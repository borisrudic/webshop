const { faker } = require('@faker-js/faker');
const { sequelize, Product } = require('../models');

function makeProduct() {
    return {
        name: faker.commerce.productName(),
        description: faker.lorem.paragraph(),
        image: faker.image.url(),
        price: faker.commerce.price(),
        totalQuantity: faker.number.int({ min: 1, max: 50 }),
        category: faker.commerce.department(),
    };
}

async function seed() {
    await sequelize.sync();
    await Product.bulkCreate(Array.from({ length: 50 }, makeProduct));
    console.log('Added 50 sample products.');
}

seed().catch((error) => {
    console.error('Product seeding failed:', error.message);
    process.exitCode = 1;
}).finally(() => sequelize.close());
