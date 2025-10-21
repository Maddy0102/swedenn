import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import database_connection from './DataBase/db.js';
import userRouter from './Routes/user.js';
import movieRouter from './Routes/movie.js';
import dashboardRouter from './Routes/dashboard.js';
import otprouter from './Routes/otp.js';
import emailRouter from './Routes/email.js';
import blockRouter from './Routes/block.js';
import authrouter from './Routes/auth.js';
import path from 'path';

dotenv.config();

const app = express();

// Use CORS — allow your One.com domains
app.use(cors({
  origin: [
    "https://yourdomain.com",
    "https://admin.yourdomain.com",
    "https://user.yourdomain.com"
  ],
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files (uploads)
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads/movies')));

// Routes
app.use('/api', userRouter);
app.use('/movie', movieRouter);
app.use('/dashboard', dashboardRouter);
app.use('/auth', authrouter);
app.use('/otp', otprouter);
app.use('/booking', emailRouter);
app.use('/seats', blockRouter);

// Health check route
app.get("/", (req, res) => res.send("✅ Backend server running successfully"));

// Connect DB
database_connection();

// Server listen
const PORT = process.env.PORT || 8004;
app.listen(PORT, () => {
  console.log(`🚀 Backend running on port ${PORT}`);
});
