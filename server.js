const express = require('express');
const userRoutes = require('./routes/userRoutes');
const logger = require('./utils/logger');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);

app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
    res.send('Node.js App is running 🚀');
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
