import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongo:27017/postsdb';

export default {
    connect: async () : Promise<void> => {
        try {
            await mongoose.connect(MONGO_URI);
            console.log('MongoDB conectado em ', MONGO_URI);
        } catch (err) {
            console.error('Erro ao conectar no MongoDB:', err);
            throw err;
        }
    }
};