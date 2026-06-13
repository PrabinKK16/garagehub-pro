export const successResponse = (res, data = {}, message = "Success", statusCode = 200) => {
  return res.status(statusCode).json({ success: true, message, ...data });
};

export const errorResponse = (res, message = "Error", statusCode = 400, errors = null) => {
  return res.status(statusCode).json({ success: false, message, ...(errors && { errors }) });
};

export const paginate = async (Model, query = {}, options = {}) => {
  const { page = 1, limit = 10, sort = { createdAt: -1 }, populate = null, select = null } = options;
  const skip = (Number(page) - 1) * Number(limit);
  const total = await Model.countDocuments(query);
  let q = Model.find(query).sort(sort).skip(skip).limit(Number(limit));
  if (select) q = q.select(select);
  if (populate) q = q.populate(populate);
  const docs = await q;
  return {
    docs,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / Number(limit)),
      hasNextPage: Number(page) < Math.ceil(total / Number(limit)),
      hasPrevPage: Number(page) > 1,
    },
  };
};

export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export const buildVehicleQuery = (userId, reqQuery) => {
  const query = { user: userId, isActive: true };
  if (reqQuery.search) {
    const regex = new RegExp(reqQuery.search, "i");
    query.$or = [{ name: regex }, { make: regex }, { model: regex }, { registrationNumber: regex }];
  }
  if (reqQuery.fuelType) query.fuelType = reqQuery.fuelType;
  if (reqQuery.isFavorite) query.isFavorite = reqQuery.isFavorite === "true";
  return query;
};

export const buildSort = (sortBy = "createdAt", sortOrder = "desc") => {
  return { [sortBy]: sortOrder === "asc" ? 1 : -1 };
};
