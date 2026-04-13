import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

const connectDB = async () => {
    try {
        let mongoUri;
        
        if (process.env.MONGO_URI) {
            mongoUri = process.env.MONGO_URI;
            console.log('Using Production MongoDB Atlas Database...');
        } else {
            const mongoServer = await MongoMemoryServer.create();
            mongoUri = mongoServer.getUri();
            console.log('Using Virtual Presentation Database (Memory Server)...');
        }
        
        const conn = await mongoose.connect(mongoUri);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

export default connectDB;
