const mongoose = require('mongoose');

async function connectDB() {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);

        console.log(`✅ MongoDB connected:- HOST - ${conn.connection.host} PORT - ${conn.connection.port}`);

        // 🔹 Listen for disconnection events (optional safety)
        mongoose.connection.on('disconnected', () => {
            console.log('⚠️ MongoDB disconnected. Attempting to reconnect...');
        });

        // 🔹 (Optional) Handle reconnection errors or warnings
        mongoose.connection.on('reconnected', () => {
            console.log('🔁 MongoDB reconnected successfully!');
        });

        mongoose.connection.on('error', (err) => {
            console.error('❌ MongoDB connection error:', err.message);
        });

    } catch (error) {
        console.error('❌ Initial MongoDB connection error:', error);
        process.exit(1); // Exit if DB fails at startup
    }
}

module.exports = connectDB;
