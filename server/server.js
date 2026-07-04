const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

// Route files
const auth = require('./routes/auth');
const recommendation = require('./routes/recommendation');
const admin = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors({
    origin: true, // Dynamically allow the requesting origin
    credentials: true
}));

// Mount routers
app.use('/api/auth', auth);
app.use('/api/recommend', recommendation);
app.use('/api/admin', admin);

// Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/careercraft', {
})
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

app.get('/', (req, res) => {
    res.send('CareerCraft API is running');
});

// Seeding/Initialization script route (dev only)
app.post('/api/seed', async (req, res) => {
    const Career = require('./models/Career');
    // ... logic to seed initial data if needed
    res.send('Seeding endpoint');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
