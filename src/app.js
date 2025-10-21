const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');
const cors = require('cors');
const errorHandler = require('./middlewares/errorHandler');
const logger = require('./middlewares/logger');
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");
const cookieParser = require('cookie-parser');
const multer = require('multer');

const app = express(); // initialize express app
app.use(helmet()); // for setting various HTTP headers for app security
app.use(cors({ origin: process.env.FRONTEND_URL || '*', credentials: true })); // to enable CORS
app.use(express.json()); // to parse JSON request body
app.use(errorHandler); // all error handling at one place
app.use(logger); // custom logger middleware
app.use(cookieParser()); // to parse cookies

// Use morgan for logging HTTP requests in development mode
if (process.env.NODE_ENV === 'dev') {
    app.use(morgan('dev')); // logging only in dev mode
}

// Swagger route
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', uptime: process.uptime() }); // health check endpoint
});

app.use('/api/v1', require('./routes')); // main router

module.exports = app; // export app for server.js and testing
