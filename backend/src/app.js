import cors from 'cors';
import express from 'express';
import usageRouter from './routes/usageRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api', usageRouter);

export default app;
