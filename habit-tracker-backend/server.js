import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './db.js';
import habitsRouter from './routes/habits.js';
import authRouter from './routes/auth.js';
dotenv.config();

const app = express();
app.use(cors({
    origin: [
        'https://habit-tracker-magicbox2.vercel.app',
        'http://localhost:5173'
    ]
}));
app.use(express.json());

const PORT = process.env.PORT || 3001;

app.get('/api/test', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');
        res.json({ message: 'DB connected!', time: result.rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'DB connection failed' });
    }
});
app.use('/api/habits', habitsRouter);
app.use('/api/auth', authRouter);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});