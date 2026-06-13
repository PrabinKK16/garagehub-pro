import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/User.js";
import Vehicle from "../models/Vehicle.js";
import { ServiceRecord, FuelLog, Expense, Reminder, Insurance, Notification } from "../models/index.js";

const seed = async () => {
  await connectDB();
  console.log("🌱 Starting seed...");

  await Promise.all([
    User.deleteMany({}), Vehicle.deleteMany({}), ServiceRecord.deleteMany({}),
    FuelLog.deleteMany({}), Expense.deleteMany({}), Reminder.deleteMany({}),
    Insurance.deleteMany({}), Notification.deleteMany({}),
  ]);
  console.log("🗑️  Cleared existing data");

  const admin = await User.create({
    firstName: "Admin", lastName: "User",
    email: process.env.ADMIN_EMAIL || "admin@garagehubpro.com",
    password: process.env.ADMIN_PASSWORD || "Admin@123456",
    role: "admin", isActive: true, isEmailVerified: true,
  });
  console.log("👤 Admin created:", admin.email);

  const user = await User.create({
    firstName: "Arjun", lastName: "Mehta",
    email: "demo@garagehubpro.com", password: "Demo@123456",
    role: "user", isActive: true, isEmailVerified: true,
    phone: "+91 98765 43210", garageLocation: "Mumbai, Maharashtra",
  });
  console.log("👤 Demo user created:", user.email);

  const vehicle1 = await Vehicle.create({
    user: user._id, name: "My Swift", make: "Maruti Suzuki", model: "Swift",
    year: 2021, variant: "ZXi AMT", fuelType: "Petrol", transmission: "AMT",
    registrationNumber: "MH12AB1234", odometer: 24500,
    purchaseDate: new Date("2021-03-15"), purchasePrice: 850000, isFavorite: true, healthScore: 88,
  });

  const vehicle2 = await Vehicle.create({
    user: user._id, name: "Family Creta", make: "Hyundai", model: "Creta",
    year: 2022, variant: "SX(O)", fuelType: "Diesel", transmission: "Automatic",
    registrationNumber: "MH12CD5678", odometer: 18200,
    purchaseDate: new Date("2022-06-20"), purchasePrice: 1750000, healthScore: 92,
  });
  console.log("🚗 Vehicles created");

  const serviceTypes = ["Oil Change", "General Service", "Tire Change", "Brake Repair", "AC Service"];
  const centers = ["Maruti True Value", "Hyundai Service Center", "Quick Fix Auto", "AutoCare Plus"];
  for (let i = 0; i < 8; i++) {
    await ServiceRecord.create({
      vehicle: vehicle1._id, user: user._id,
      serviceType: serviceTypes[i % serviceTypes.length],
      date: new Date(Date.now() - i * 45 * 24 * 60 * 60 * 1000),
      cost: 2000 + Math.floor(Math.random() * 8000),
      mileage: 24500 - i * 3000,
      serviceCenter: centers[i % centers.length],
    });
  }

  for (let i = 0; i < 12; i++) {
    await FuelLog.create({
      vehicle: vehicle1._id, user: user._id,
      date: new Date(Date.now() - i * 12 * 24 * 60 * 60 * 1000),
      quantity: 30 + Math.floor(Math.random() * 20),
      cost: 2800 + Math.floor(Math.random() * 1500),
      odometer: 24500 - i * 600,
      efficiency: parseFloat((14 + Math.random() * 3).toFixed(1)),
      station: ["HP Petrol Pump", "BPCL Station", "Indian Oil"][i % 3],
      isFull: true,
    });
  }

  const categories = ["Fuel", "Service", "Parking", "Toll", "Accessories"];
  for (let i = 0; i < 10; i++) {
    await Expense.create({
      vehicle: vehicle1._id, user: user._id,
      category: categories[i % categories.length],
      amount: 200 + Math.floor(Math.random() * 3000),
      date: new Date(Date.now() - i * 8 * 24 * 60 * 60 * 1000),
      description: `${categories[i % categories.length]} expense ${i + 1}`,
    });
  }

  await Reminder.create({ vehicle: vehicle1._id, user: user._id, title: "Next Oil Change", type: "Oil Change", priority: "High", dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), dueMileage: 27500 });
  await Reminder.create({ vehicle: vehicle1._id, user: user._id, title: "PUC Certificate Renewal", type: "PUC Certificate", priority: "Critical", dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) });

  await Insurance.create({
    vehicle: vehicle1._id, user: user._id, provider: "HDFC ERGO",
    policyNumber: "HDFC-2024-MH12AB1234", coverageAmount: 850000, premium: 12500,
    startDate: new Date("2024-03-15"), expiryDate: new Date("2025-03-14"), coverageType: "Comprehensive",
  });

  await Notification.create({ user: user._id, title: "Welcome to GarageHub Pro!", message: "Your garage is set up. Start by exploring your dashboard.", type: "success", relatedVehicle: vehicle1._id });
  await Notification.create({ user: user._id, title: "PUC Certificate Expiring Soon", message: "PUC for My Swift expires in 7 days.", type: "danger", relatedVehicle: vehicle1._id });

  console.log("📋 Records seeded");
  console.log("\n✅ Seed complete!");
  console.log("─────────────────────────────────");
  console.log("Admin:  admin@garagehubpro.com / Admin@123456");
  console.log("Demo:   demo@garagehubpro.com  / Demo@123456");
  console.log("─────────────────────────────────");
  process.exit(0);
};

seed().catch((err) => { console.error("❌ Seed failed:", err); process.exit(1); });
