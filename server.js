require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/authRoutes');


const app = express();
app.use(express.json());
app.use(cookieParser());


app.use('/api', authRoutes);


app.listen(3000, () => console.log('Server running on port 3000'));