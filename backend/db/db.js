const mongoose = require("mongoose");

if (require("fs").existsSync(__dirname + "/../.env"))
  process.loadEnvFile(__dirname + "/../.env");
if (!process.env.MONGO_URI || !process.env.JWT_SECRET)
  throw Error("Missing MONGO_URI or JWT_SECRET");
const conn = () => mongoose.connect(process.env.MONGO_URI);

const Userschema = new mongoose.Schema(
  {
    available: { type: Boolean, default: true },
    verified: { type: Boolean, default: false },
    accountState: { type: String, default: "active" },
    address: String,
    profession: String,
    serviceArea: String,
    experienceYears: { type: Number, min: 0 },
    bio: String,
    fname: {
      required: true,
      type: String,
    },
    lname: {
      required: true,
      type: String,
    },
    phone: {
      type: String,
      required: true,
    },
    city: {
      required: true,
      type: String,
    },
    email: {
      required: true,
      type: String,
      unique: true,
    },
    bdate: {
      required: true,
      type: Date,
    },
    password: { select: false, required: true, type: String },
    role: {
      enum: ["customer", "provider", "admin"],
      type: String,
      required: true,
      default: "customer",
    },
  },
  { timestamps: true },
);

Userschema.set("toJSON", {
  transform: (doc, obj) => {
    delete obj.password;
  },
});
const userModel = mongoose.model("mahartyuser", Userschema);

const servicesSchema = new mongoose.Schema(
  {
    requesterId: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    category: {
      required: true,
      type: String,
      enum: [
        "plumbing",
        "electricity",
        "cooling",
        "carpentry",
        "paint",
        "devices",
      ],
    },
    description: {
      type: String,
      required: true,
    },
    images: [String],
    image: String,
    budget: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    time: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["open", "quoted", "booked", "completed", "cancelled"],
      default: "open",
    },
    isPublished: { default: true, type: Boolean },
  },
  { timestamps: true },
);

const serviceModel = mongoose.model("Mahartyservices", servicesSchema);
module.exports = { conn, userModel, serviceModel };
const model = (name, fields) =>
  (module.exports[name] = mongoose.model(
    name,
    new mongoose.Schema(fields, { timestamps: true }),
  ));
const ref = (type) => ({
  type: mongoose.Schema.Types.ObjectId,
  ref: type,
  required: true,
});
const state = (...values) => ({
  type: String,
  enum: values,
  default: values[0],
});
const person = ref(userModel.modelName),
  job = ref(serviceModel.modelName);
const terms = {
  serviceId: job,
  providerId: person,
  price: { type: Number, min: 1, required: true },
  date: Date,
  time: String,
};
model("Offer", {
  ...terms,
  images: [String],
  duration: Number,
  invoice: Boolean,
  labor: Number,
  parts: Number,
  message: String,
  warrantyDays: { type: Number, min: 0, default: 30 },
  status: state("pending", "accepted", "rejected"),
});
model("Booking", {
  location: String,
  notes: String,
  ...terms,
  customerId: person,
  offerId: ref("Offer"),
  status: state("confirmed", "completed", "cancelled"),
  fixedId: mongoose.Schema.Types.ObjectId,
  paymentStatus: state("pending", "reported", "paid"),
});

const listing = {
  providerId: person,
  title: { type: String, required: true },
  category: { type: String, required: true },
  description: String,
};
model("FixedService", {
  ...listing,
  price: terms.price,
  isActive: { type: Boolean, default: true },
  duration: Number,
  warranty: Number,
  includes: [String],
});
model("PortfolioItem", {
  ...listing,
  location: String,
  image: String,
  images: [String],
  beforeAfter: Boolean,
});

const bookingRef = ref("Booking");
model("Review", {
  bookingId: { ...bookingRef, unique: true },
  customerId: person,
  providerId: person,
  rating: {
    type: Number,
    min: 1,
    max: 5,
    required: true,
    validate: Number.isInteger,
  },
  comment: String,
});

model("Dispute", {
  bookingId: bookingRef,
  raisedBy: person,
  reason: { type: String, trim: true, required: true },
  status: state("open", "resolved"),
});

model("Message", {
  sender: person,
  recipient: person,
  serviceId: job,
  text: { type: String, trim: true, required: true, maxlength: 2000 },
});
