
const errorHandler = (err, req, res, next) => {
  console.error("Error:", err);

  let statusCode = 500;
  let message = "Internal Server Error";

  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map(error => error.message)
      .join(", ");
  } else if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid data format";
  } else if (err.code === 11000) {
    statusCode = 400;
    message = "Duplicate value is not allowed";
  }

  res.status(statusCode).json({
    success: false,
    message
  });
};

module.exports = errorHandler;
