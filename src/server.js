require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const mongoose = require('mongoose');

const PORT = process.env.PORT || 5000;
let server;

// ✅ Start the server only after DB connection
connectDB()
    .then(() => {
        server = app.listen(PORT, () => {
            console.log(`✅ Server is running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error('❌ Failed to start server:', err);
    });

const shutdown = async (signal) => {
    console.log(`\n🛑 Received ${signal}. Closing gracefully...`);

    try {
        if (server) {
            await new Promise((resolve) => {
                server.close(() => {
                    console.log('🔌 HTTP server closed.');
                    resolve();
                });
            });
        }

        if (mongoose.connection.readyState === 1) {
            await mongoose.connection.close();
            console.log('🗄️ MongoDB connection closed.');
        }
    } catch (err) {
        console.error('⚠️ Error during shutdown:', err);
    }

    // 🕐 Let console logs flush
    setTimeout(() => {
        process.exit(0);
    }, 1000);
};



// ✅ Handle process termination signals
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

// ⚠️ Important: Handle Nodemon restart on Windows manually
if (process.env.NODE_ENV === 'dev' || process.env.NODE_ENV === 'development') {
    // Nodemon restarts the process; close old one quickly
    process.once('SIGUSR2', async () => {
        await shutdown('SIGUSR2');
        // Force exit so Nodemon can restart immediately
        process.kill(process.pid, 'SIGUSR2');
    });
}
