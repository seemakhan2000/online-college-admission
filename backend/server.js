const express = require('express');
const app = express();
const path = require('path');
const cors = require('cors');
const fs = require('fs');
const uploadDir = 'public/uploads';
const multer = require('multer');

const connectDB = require('./config/db');
const applicationRoutes = require('./routes/applicationRoutes');
const authRoutes = require('./routes/authRoutes');
const authRoutess = require('./routes/authRoutess');







app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

connectDB();


app.use('/api/applications', applicationRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/auth', authRoutess);




const PORT = 8000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
