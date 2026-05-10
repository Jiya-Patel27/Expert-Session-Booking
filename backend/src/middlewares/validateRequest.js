const ApiError = require("../utils/ApiError");

function validateRequest(schema, target = "body") {
  return (req, _res, next) => {
    const { error, value } = schema.validate(req[target], {
      abortEarly: false,
      stripUnknown: true
    });

    if (error) {
      return next(
        new ApiError(400, "Validation failed", error.details.map((detail) => detail.message))
      );
    }

    req[target] = value;
    return next();
  };
}

module.exports = validateRequest;
