import mongoose from "mongoose";

const vehicleSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    name: { type: String, trim: true },
    make: { type: String, required: [true, "Make is required"], trim: true },
    model: { type: String, required: [true, "Model is required"], trim: true },
    year: {
      type: Number,
      required: [true, "Year is required"],
      min: 1900,
      max: new Date().getFullYear() + 2,
    },
    variant: { type: String, trim: true },
    fuelType: {
      type: String,
      enum: ["Petrol", "Diesel", "Electric", "Hybrid", "CNG"],
      default: "Petrol",
    },
    transmission: {
      type: String,
      enum: ["Manual", "Automatic", "CVT", "AMT", "DCT", ""],
      default: "",
    },
    registrationNumber: { type: String, trim: true, uppercase: true },
    vinNumber: { type: String, trim: true, uppercase: true },
    odometer: { type: Number, default: 0, min: 0 },
    coverImage: { type: String, default: null },
    coverImagePublicId: { type: String, default: null },
    purchaseDate: { type: Date },
    purchasePrice: { type: Number, min: 0 },
    isFavorite: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    notes: { type: String, maxlength: 1000 },
    healthScore: { type: Number, default: null, min: 0, max: 100 },
    healthLastCalculated: { type: Date },
  },
  { timestamps: true },
);

vehicleSchema.index({ user: 1, createdAt: -1 });
vehicleSchema.virtual("displayName").get(function () {
  return this.name || `${this.make} ${this.model}`;
});

export default mongoose.model("Vehicle", vehicleSchema);
