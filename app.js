const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();
const cookieParser = require('cookie-parser');

const dbConnect = require('./config/db');
dbConnect();

//import routes
const authRoutes = require('./routes/auth.route');
const jobApplicationRoutes = require('./routes/job_application.routes');


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api',jobApplicationRoutes);

const PORT = process.env.PORT || 4000;


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
})
