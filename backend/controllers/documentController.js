import { VehicleDocument } from "../models/index.js";
import { cloudinary } from "../config/cloudinary.js";
import { asyncHandler } from "../utils/apiResponse.js";
import Vehicle from "../models/Vehicle.js";

const checkOwnership = async (vehicleId, userId) => {
  const v = await Vehicle.findOne({ _id: vehicleId, user: userId });
  if (!v)
    throw Object.assign(new Error("Vehicle not found"), { statusCode: 404 });
  return v;
};

export const getDocuments = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  const documents = await VehicleDocument.find({
    vehicle: req.params.vehicleId,
  }).sort({ uploadedAt: -1 });
  res.json({ success: true, documents });
});

export const uploadDocument = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  if (!req.file)
    return res
      .status(400)
      .json({ success: false, message: "No file uploaded" });
  const document = await VehicleDocument.create({
    vehicle: req.params.vehicleId,
    user: req.user._id,
    documentType: req.body.documentType || "Other",
    label: req.body.label || req.body.documentType,
    fileUrl: req.file.path,
    filePublicId: req.file.filename,
    fileType: req.file.mimetype,
    fileSize: req.file.size,
    expiryDate: req.body.expiryDate || null,
    notes: req.body.notes,
  });
  res
    .status(201)
    .json({ success: true, message: "Document uploaded", document });
});

export const deleteDocument = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  const document = await VehicleDocument.findOneAndDelete({
    _id: req.params.docId,
    vehicle: req.params.vehicleId,
  });
  if (!document)
    return res
      .status(404)
      .json({ success: false, message: "Document not found" });
  if (document.filePublicId) {
    await cloudinary.uploader
      .destroy(document.filePublicId, {
        resource_type:
          document.fileType === "application/pdf" ? "raw" : "image",
      })
      .catch(() => {});
  }
  res.json({ success: true, message: "Document deleted" });
});
