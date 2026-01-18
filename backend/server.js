import express from 'express';
import { client, connectDB } from './config/mongodb.js';
import { initModels } from './models/index.js';
import router from './routers/index.js';
import cors from 'cors';
import errorHandler from './middlewares/errorHandler.js';
import dotenv from 'dotenv';
dotenv.config();

connectDB();
initModels(client.db('securityDB'));

const PORT = process.env.PORT || 3000;
const server = express();
server.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
server.use(express.json());

server.use('/api', router);
server.use(errorHandler);

server.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
})