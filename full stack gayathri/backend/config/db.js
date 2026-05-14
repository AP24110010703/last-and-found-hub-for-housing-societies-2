const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const connectDB = async () => {
    const atlasUri = "mongodb+srv://srivigneshthokala_db_user:LostFound%40123@cluster0.xblboip.mongodb.net/lostfound?retryWrites=true&w=majority";
    const localUri = "mongodb://127.0.0.1:27017/lostfound";

    try {
        console.log('Attempting to connect to MongoDB Atlas...');
        const conn = await mongoose.connect(atlasUri, {
            serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds
        });
        console.log(`MongoDB Atlas Connected: ${conn.connection.host}`);
    } catch (atlasError) {
        console.warn('Atlas connection failed. Falling back to Local MongoDB...');
        try {
            const conn = await mongoose.connect(localUri);
            console.log(`Local MongoDB Connected: ${conn.connection.host}`);
        } catch (localError) {
            console.error(`Database Error: ${localError.message}`);
            process.exit(1);
        }
    }
};

module.exports = connectDB;
