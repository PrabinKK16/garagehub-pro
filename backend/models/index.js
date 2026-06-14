import mongoose from "mongoose";

const serviceRecordSchema = new mongoose.Schema(
  {
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vehicle",
      required: true,
      index: true,
    },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    serviceType: {
      type: String,
      required: [true, "Service type is required"],
      enum: [
        "Oil Change",
        "Tire Change",
        "Battery Replacement",
        "Brake Repair",
        "Engine Repair",
        "General Service",
        "AC Service",
        "Wheel Alignment",
        "Other",
      ],
    },
    date: { type: Date, required: [true, "Date is required"] },
    cost: { type: Number, required: [true, "Cost is required"], min: 0 },
    mileage: { type: Number, min: 0 },
    serviceCenter: { type: String, trim: true },
    notes: { type: String, maxlength: 1000 },
  },
  { timestamps: true },
);
serviceRecordSchema.index({ vehicle: 1, date: -1 });

const fuelLogSchema = new mongoose.Schema(
  {
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vehicle",
      required: true,
      index: true,
    },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    date: { type: Date, required: true },
    quantity: {
      type: Number,
      required: [true, "Quantity is required"],
      min: 0.1,
    },
    cost: { type: Number, required: [true, "Cost is required"], min: 0 },
    pricePerLiter: { type: Number },
    odometer: { type: Number, min: 0 },
    efficiency: { type: Number },
    fuelType: { type: String, enum: ["Petrol", "Diesel", "CNG", "Electric"] },
    station: { type: String, trim: true },
    isFull: { type: Boolean, default: true },
    notes: { type: String },
  },
  { timestamps: true },
);
fuelLogSchema.index({ vehicle: 1, date: -1 });
fuelLogSchema.pre("save", function (next) {
  if (this.quantity > 0) this.pricePerLiter = this.cost / this.quantity;
  next();
});

const expenseSchema = new mongoose.Schema(
  {
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vehicle",
      required: true,
      index: true,
    },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    category: {
      type: String,
      required: true,
      enum: [
        "Fuel",
        "Service",
        "Insurance",
        "Parking",
        "Toll",
        "Accessories",
        "Repairs",
        "Miscellaneous",
      ],
    },
    amount: { type: Number, required: [true, "Amount is required"], min: 0 },
    date: { type: Date, required: true },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    notes: { type: String },
  },
  { timestamps: true },
);
expenseSchema.index({ vehicle: 1, date: -1 });

const reminderSchema = new mongoose.Schema(
  {
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vehicle",
      required: true,
      index: true,
    },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: [true, "Title is required"], trim: true },
    type: {
      type: String,
      enum: [
        "Oil Change",
        "Tire Rotation",
        "Insurance Renewal",
        "Battery Check",
        "Service Due",
        "Registration Renewal",
        "PUC Certificate",
        "Custom",
      ],
      default: "Custom",
    },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Medium",
    },
    dueDate: { type: Date, required: true },
    dueMileage: { type: Number },
    description: { type: String },
    isCompleted: { type: Boolean, default: false },
    completedAt: { type: Date },
    notificationSent: { type: Boolean, default: false },
  },
  { timestamps: true },
);
reminderSchema.index({ vehicle: 1, dueDate: 1 });
reminderSchema.index({ user: 1, dueDate: 1, isCompleted: 1 });

const insuranceSchema = new mongoose.Schema(
  {
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vehicle",
      required: true,
      index: true,
    },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    provider: {
      type: String,
      required: [true, "Provider is required"],
      trim: true,
    },
    policyNumber: {
      type: String,
      required: [true, "Policy number is required"],
      trim: true,
    },
    coverageAmount: { type: Number, required: true, min: 0 },
    premium: { type: Number, min: 0 },
    startDate: { type: Date, required: true },
    expiryDate: { type: Date, required: true },
    coverageType: {
      type: String,
      enum: [
        "Comprehensive",
        "Third Party",
        "Third Party Fire & Theft",
        "Zero Depreciation",
        "",
      ],
    },
    notes: { type: String },
  },
  { timestamps: true },
);

const vehicleDocumentSchema = new mongoose.Schema(
  {
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vehicle",
      required: true,
      index: true,
    },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    documentType: {
      type: String,
      required: true,
      enum: [
        "Insurance",
        "Registration Certificate",
        "Pollution Certificate",
        "Warranty Card",
        "Service Invoice",
        "Purchase Invoice",
        "Loan Document",
        "Other",
      ],
    },
    label: { type: String, trim: true },
    fileUrl: { type: String, required: true },
    filePublicId: { type: String },
    fileType: { type: String },
    fileSize: { type: Number },
    uploadedAt: { type: Date, default: Date.now },
    expiryDate: { type: Date },
    notes: { type: String },
  },
  { timestamps: true },
);
vehicleDocumentSchema.index({ vehicle: 1, documentType: 1 });

const notificationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: {
      type: String,
      enum: ["info", "warning", "danger", "success"],
      default: "info",
    },
    relatedVehicle: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle" },
    relatedReminder: { type: mongoose.Schema.Types.ObjectId, ref: "Reminder" },
    isRead: { type: Boolean, default: false },
    readAt: { type: Date },
    actionUrl: { type: String },
  },
  { timestamps: true },
);
notificationSchema.index({ user: 1, isRead: 1, createdAt: -1 });

export const ServiceRecord = mongoose.model(
  "ServiceRecord",
  serviceRecordSchema,
);
export const FuelLog = mongoose.model("FuelLog", fuelLogSchema);
export const Expense = mongoose.model("Expense", expenseSchema);
export const Reminder = mongoose.model("Reminder", reminderSchema);
export const Insurance = mongoose.model("Insurance", insuranceSchema);
export const VehicleDocument = mongoose.model(
  "VehicleDocument",
  vehicleDocumentSchema,
);
export const Notification = mongoose.model("Notification", notificationSchema);
