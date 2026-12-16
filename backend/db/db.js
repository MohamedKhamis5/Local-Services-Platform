require("dotenv").config();
const mongoose = require("mongoose");

const conn = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing in .env file");
  }
  await mongoose.connect(process.env.MONGO_URI);
};

// ================= 1. جدول المستخدمين =================
const Userschema = new mongoose.Schema(
  {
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
    password: {
      required: true,
      type: String,
    },
    role: {
      type: String,
      required: true,
      default: "customer",
    },
    status: {
      type: String,
      enum: ["active", "pending", "suspended"],
      default: "active",
    },
    specialty: {
      type: String,
      default: "فني صيانة معتمد",
    },
    rating: {
      type: Number,
      default: 5.0,
    },
    reviewsCount: {
      type: Number,
      default: 0,
    },
    fixedServices: {
      type: Array,
      default: [],
    },
    portfolioProjects: {
      type: Array,
      default: [],
    },
  },
  { timestamps: true }
);

const userModel = mongoose.model("mahartyuser", Userschema);

// ================= 2. جدول طلبات الصيانة والخدمات =================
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
      enum: ["plumbing", "electricity", "cooling", "carpentry", "paint", "devices"],
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      default: "",
    },
    images: {
      type: [String],
      default: [],
    },
    budget: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    time: {
      type: String,
      default: "فوري",
    },
    location: {
      type: String,
      required: true,
    },
    notes: {
      type: String,
      default: "",
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
    status: {
      type: String,
      enum: ["open", "scheduled", "in_progress", "completed", "cancelled"],
      default: "open",
    },
    isUrgent: {
      type: Boolean,
      default: false,
    },
    acceptedOfferId: {
      type: String,
      default: null,
    },
    technicianName: {
      type: String,
      default: "",
    },
    technicianSpecialty: {
      type: String,
      default: "",
    },
    technicianRating: {
      type: Number,
      default: 4.9,
    },
    technicianReviews: {
      type: Number,
      default: 24,
    },
    finalPrice: {
      type: Number,
      default: 0,
    },
    progress: {
      type: Number,
      default: 65,
    },
    rating: {
      type: Number,
      default: null,
    },
    reviewComment: {
      type: String,
      default: "",
    },
    paymentMethod: {
      type: String,
      default: "محفظة مهارتي / إلكتروني",
    },
  },
  { timestamps: true }
);

const serviceModel = mongoose.model("Mahartyservices", servicesSchema);

// ================= 3. جدول عروض أسعار الحرفيين =================
const offerSchema = new mongoose.Schema(
  {
    serviceId: {
      type: String,
      required: true,
    },
    serviceTitle: {
      type: String,
      default: "",
    },
    craftsmanId: {
      type: String,
      required: true,
    },
    craftsmanName: {
      type: String,
      required: true,
    },
    craftsmanSpecialty: {
      type: String,
      default: "فني صيانة معتمد",
    },
    craftsmanAvatar: {
      type: String,
      default: "",
    },
    craftsmanRating: {
      type: Number,
      default: 4.9,
    },
    reviewsCount: {
      type: Number,
      default: 12,
    },
    distance: {
      type: String,
      default: "3.5 كم",
    },
    availability: {
      type: String,
      default: "متاح اليوم",
    },
    price: {
      type: Number,
      required: true,
    },
    labor: {
      type: Number,
      default: 0,
    },
    parts: {
      type: Number,
      default: 0,
    },
    warranty: {
      type: Number,
      default: 30,
    },
    message: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);

const offerModel = mongoose.model("Mahartyoffers", offerSchema);

module.exports = { conn, userModel, serviceModel, offerModel };