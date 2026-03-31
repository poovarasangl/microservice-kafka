import express from 'express';
import { Kafka } from 'kafkajs';
import cors from 'cors'

const app = express();

app.use(cors({
    origin: "http://localhost:3000"
}))
app.use(express.json())

const kafka = new kafka({
    clientId: "payment-service",
    brokers: ["localhost:9094"],
})
