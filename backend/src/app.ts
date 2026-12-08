import express, { type ErrorRequestHandler } from 'express';
import cors from 'cors';
import crmRouter from './routes/crm';

const app = express();

const allowedOrigins = new Set([
  process.env.FRONTEND_URL,
  'https://paryaniteacompany.in',
  'https://www.paryaniteacompany.in',
  'https://wt-deployment-nor1.vercel.app',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
].filter((allowedOrigin): allowedOrigin is string => Boolean(allowedOrigin))
  .map((allowedOrigin) => allowedOrigin.replace(/\/+$/, '')));

app.use(cors({
  origin: (origin, callback) => {
    callback(null, !origin || allowedOrigins.has(origin.replace(/\/+$/, '')));
  },
}));
app.use(express.json({ limit: '1mb' }));
app.use('/api', crmRouter);

const handleError: ErrorRequestHandler = (error, _request, response, _next) => {
  console.error('CRM API error:', error);
  response.status(500).json({ error: 'The server could not complete this request.' });
};

app.use(handleError);

export default app;
