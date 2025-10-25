const express = require('express');
const dotenv = require("dotenv");
const morgan = require('morgan');
const dbConnect= require('./config/dbConnect');
const couponRoutes = require('./routes');
const globalError = require('./middlewares/globalError');
const ApiError = require('./utils/apiError');

// Load environment variables
dotenv.config({ path: "config.env" });

const app = express();

// Middlewares
app.use(express.json());
app.use(morgan("dev"));

// Connect to database
dbConnect();

// Mount routes
couponRoutes(app);

// Handle not found routes
app.all("*", (req, res, next) => {
  next(new ApiError(`can't find this route ${req.originalUrl}`, 400));
});

// Global error handler
app.use(globalError);

const PORT = process.env.PORT || 3000;

// Start server
const server = app.listen(PORT, () => {
  console.log(`server is running in port ${PORT}`);
});

// Handle unhandled rejections
process.on("unhandledRejection", (err) => {
  console.log(`unhandledRejection error ${err.name} ${err.message}`);
  server.close(() => {
    console.log("server shutting down");
    process.exit(1);
  });
});
