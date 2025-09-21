const product = require('../models/Product');

const getProducts = async (req, res) => {
    try {
        const products = await product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const getProductById = async (req, res) => {
    try {
        const prod = await product.findById(req.params.id);
        if (!prod) {
            return res.status(404).json({ message: 'Product Not Found' });
        }
        res.status(200).json(prod);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }

};

const createProduct = async (req, res) => {
    try {
        console.log(req.body, req.user, "Requestproduct")
        const { name, price } = req.body;
        if (!name || !price) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        const addproduct = await product.create({ name, price });
        res.status(201).json(addproduct);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error });
    }

};

module.exports = { getProducts, getProductById, createProduct };