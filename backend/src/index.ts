import cors from 'cors';
import express from 'express';
import router from './router';

const app = express();
const PORT = process.env.BACKEND_PORT || 4000;

app.use(cors({ origin: process.env.FRONTEND_ORIGIN ?? true }));
app.use(express.json());

app.use('/', router);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});