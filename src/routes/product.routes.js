const { Router } = require('express');
const router = Router();
const { getProducts, getProductById, createProduct } = require('../controllers/product.controller');
const { body } = require("express-validator");
const validateRequest = require('../middlewares/expressValidator');
const { default: authorize } = require('../middlewares/auth');


/**
 * @swagger
 * /products/getProducts:
 *   get:
 *     summary: Get all products
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: List of products
 */
router.get('/getProducts', getProducts);
router.get('/getProductById/:id', getProductById);

/**
 * @swagger
 * /products/createProduct:
 *   post:
 *     summary: Create a new product
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *     responses:
 *       201:
 *         description: Product created successfully
 */
router.post('/createProduct', [
    // validation middleware using express-validator package 
    body('name').notEmpty().withMessage('Name is required'),
    body('price').notEmpty().withMessage('Price is required').isNumeric().withMessage('Price must be a number')
], validateRequest, authorize, createProduct); // custom middleware to handle validation errors 

module.exports = router;