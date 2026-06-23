const { Category, Product } = require('../models');

const includeCategory = [{ model: Category, as: 'category' }];

exports.findAll = async ({ categoryId } = {}) => {
    const where = categoryId ? { categoryId } : {};

    return Product.findAll({
        where,
        include: includeCategory,
        order: [['createdAt', 'DESC']]
    });
};

exports.findByPk = async (id) => Product.findByPk(id, {
    include: includeCategory
});

exports.create = async (values) => {
    const product = await Product.create(values);
    return exports.findByPk(product.id);
};
