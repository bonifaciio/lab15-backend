const express = require('express');
const categoryController = require('../controllers/category.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

const router = express.Router();

router.get('/', categoryController.getAllCategories);
router.get('/:id', categoryController.getCategoryById);
router.post('/', authMiddleware, roleMiddleware('ADMIN'), categoryController.createCategory);
router.put('/:id', authMiddleware, roleMiddleware('ADMIN'), categoryController.updateCategory);
router.delete('/:id', authMiddleware, roleMiddleware('ADMIN'), categoryController.deleteCategory);

module.exports = router;
