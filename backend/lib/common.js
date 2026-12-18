
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");
const { userModel } = require("../db/db");

const DAY = 24 * 60 * 60 * 1000;
const PRO_ROLES = ["worker", "craftsman"];
const isPro = (role) => PRO_ROLES.includes(role);
const isValidId = (id) => /^[0-9a-fA-F]{24}$/.test(String(id));
const toNumber = (v) => Number(String(v ?? "").replace(/[^\d.]/g, "")) || 0;


const httpError = (status, message, options = {}) =>
Object.assign(new Error(message), { status, ...options });


const transactionUnsupported = (error) =>
error?.code === 20 &&
/Transaction numbers are only allowed on a replica set member or mongos/i.test(error.message || "");


const pick = (body = {}, keys) =>
Object.fromEntries(keys.filter((k) => body[k] !== undefined).map((k) => [k, body[k]]));



const STORAGE_DIR = process.env.STORAGE_DIR || path.join(__dirname, "..");
const UPLOADS_DIR = path.join(STORAGE_DIR, "uploads");
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const IMAGE_EXT = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp" };
const MEDIA_EXT = { ...IMAGE_EXT, "video/mp4": ".mp4" };
const makeUploader = (maxMB, types = IMAGE_EXT, typeError = "مسموح بصور JPG أو PNG أو WEBP فقط") =>
multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => cb(null, UPLOADS_DIR),

    filename: (req, file, cb) =>
    cb(null, `${Date.now()}-${crypto.randomUUID()}${types[file.mimetype]}`)
  }),
  limits: { fileSize: maxMB * 1024 * 1024 },
  fileFilter: (req, file, cb) =>
  types[file.mimetype] ? cb(null, true) : cb(httpError(400, typeError))
});
const upload = makeUploader(5);
const uploadLarge = makeUploader(15);

const uploadMedia = makeUploader(15, MEDIA_EXT, "مسموح بصور JPG أو PNG أو WEBP أو فيديو MP4 فقط");


const allFiles = (files) => Array.isArray(files) ? files : Object.values(files || {}).flat();


const filePaths = (files = []) => files.map((f) => `uploads/${f.filename}`);


const removeUploads = (paths = []) =>
paths.
filter((p) => typeof p === "string" && p.startsWith("uploads/")).
forEach((p) => fs.unlink(path.join(UPLOADS_DIR, path.basename(p)), () => {}));


const cleanupOnError = async (req, fn) => {
  try {
    return await fn();
  } catch (err) {
    removeUploads(filePaths(allFiles(req.files)));
    if (req.file) removeUploads(filePaths([req.file]));
    throw err;
  }
};


const authmiddleware = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ message: "No Token You Are Not Authenticated" });
    }
    req.user = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }

  const user = await userModel.findById(req.user.id).select("deletedAt").lean();
  if (!user || user.deletedAt) {
    return res.status(401).json({ message: "الحساب غير موجود أو تم حذفه" });
  }
  next();
};


const optionalAuth = (req, res, next) => {
  try {
    if (req.cookies.token) req.user = jwt.verify(req.cookies.token, process.env.JWT_SECRET);
  } catch {
    req.user = undefined;
  }
  next();
};



const requireRole =
(...roles) =>
async (req, res, next) => {
  const user = await userModel.findOne({ _id: req.user.id, deletedAt: null }).select("-password");
  if (!user) return res.status(401).json({ message: "المستخدم غير موجود" });
  if (user.status === "suspended") {
    return res.status(403).json({ message: "الحساب موقوف" });
  }
  const allowed = roles.flatMap((r) => r === "pro" ? PRO_ROLES : [r]);
  if (roles.length && !allowed.includes(user.role)) {
    return res.status(403).json({ message: "غير مصرح لك" });
  }
  req.currentUser = user;
  next();
};



const orderCode = (id) => `MH-${String(id).slice(-5).toUpperCase()}`;


const formatDuration = (ms) => {
  if (!(ms > 0)) return undefined;
  const minutes = Math.max(1, Math.round(ms / 60000));
  const days = Math.floor(minutes / 1440);
  const hours = Math.floor(minutes % 1440 / 60);
  const mins = minutes % 60;
  if (days) return `${days} يوم${hours ? ` و${hours} ساعة` : ""}`;
  if (hours) return `${hours} ساعة${mins ? ` و${mins} دقيقة` : ""}`;
  return `${mins} دقيقة`;
};

const fullName = (u) => u ? `${u.fname || ""} ${u.lname || ""}`.trim() : "";

const shortName = (u) =>
u ? `${u.fname || ""} ${(u.lname || "").charAt(0)}${u.lname ? "." : ""}`.trim() : "عميل مهارتي";

module.exports = {
  DAY,
  PRO_ROLES,
  isPro,
  isValidId,
  toNumber,
  httpError,
  transactionUnsupported,
  pick,
  STORAGE_DIR,
  UPLOADS_DIR,
  upload,
  uploadLarge,
  uploadMedia,
  allFiles,
  filePaths,
  removeUploads,
  cleanupOnError,
  authmiddleware,
  optionalAuth,
  requireRole,
  orderCode,
  formatDuration,
  fullName,
  shortName
};