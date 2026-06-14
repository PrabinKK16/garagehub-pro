import { ServiceRecord, Insurance, VehicleDocument } from "../models/index.js";
import { differenceInDays } from "../utils/dateUtils.js";

export const calculateHealthScore = async (vehicleId) => {
  const now = new Date();
  let totalScore = 0;
  const breakdown = [];

  const sixMonthsAgo = new Date(now);
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
  const recentService = await ServiceRecord.findOne({
    vehicle: vehicleId,
    date: { $gte: sixMonthsAgo },
  });
  const lastService = await ServiceRecord.findOne({ vehicle: vehicleId }).sort({
    date: -1,
  });

  let serviceScore = 0;
  if (recentService) {
    serviceScore = 100;
  } else if (lastService) {
    const daysSince = differenceInDays(now, lastService.date);
    serviceScore = Math.max(0, 100 - (daysSince - 180) * 0.5);
  } else {
    serviceScore = 40;
  }
  breakdown.push({
    label: "Service Consistency",
    score: Math.round(serviceScore),
  });
  totalScore += serviceScore * 0.3;

  const activeInsurance = await Insurance.findOne({
    vehicle: vehicleId,
    expiryDate: { $gte: now },
  });
  let insuranceScore = 0;
  if (activeInsurance) {
    const daysLeft = differenceInDays(activeInsurance.expiryDate, now);
    insuranceScore =
      daysLeft > 30 ? 100 : daysLeft > 0 ? 60 + (daysLeft / 30) * 40 : 0;
  }
  breakdown.push({
    label: "Insurance Status",
    score: Math.round(insuranceScore),
  });
  totalScore += insuranceScore * 0.3;

  const docCount = await VehicleDocument.countDocuments({ vehicle: vehicleId });
  const docScore = Math.min(100, docCount * 20);
  breakdown.push({ label: "Document Status", score: Math.round(docScore) });
  totalScore += docScore * 0.2;

  const serviceCount = await ServiceRecord.countDocuments({
    vehicle: vehicleId,
  });
  const maintScore = Math.min(100, serviceCount * 10);
  breakdown.push({
    label: "Maintenance Frequency",
    score: Math.round(maintScore),
  });
  totalScore += maintScore * 0.2;

  return {
    score: Math.round(Math.min(100, Math.max(0, totalScore))),
    breakdown,
    calculatedAt: now,
  };
};
