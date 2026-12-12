const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/auth', authRoutes);
app.use('/products', productRoutes);

if (require.main === module) {
    const port = process.env.PORT || 3000;
    sequelize.sync().then(() => {
        app.listen(port, () => console.log(`WebShop API listening on port ${port}`));
    }).catch(async (error) => {
        console.error('Database setup failed:', error.message);
        process.exitCode = 1;
        await sequelize.close();
    });
}

module.exports = app;
