const product = require('../models/Product');
const user = require('../models/User');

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

const findProducts = async (req, res) => {
    // const userdata = await user.find({ age: { $gte: 18 } }).sort({ age: -1 }).limit(2);
    // const userdata = await user.findOne({ name: { $regex: 'jaimin', $options: 'i' } });
    // const productsdata = await product.deleteMany({ name: { $regex: 'care', $options: 'i' } });

    // const updateduser = await user.findByIdAndUpdate(userdata._id, { $set: { name: "jaimin koladiya" } }, { new: true })

    // await user.collection.createIndex({ name: "text", email: "text" });
    // const userdata = await user.find({ $text: { $search: "ravi" } })

    // const updatedProducts = await product.deleteOne({ name: { $regex: 'herbal', $options: 'i' } })


    // const userbyrole = await user.aggregate([
    //     // 1️⃣ Join with roles collection
    //     {
    //         $lookup: {
    //             from: "roles",
    //             localField: "role",
    //             foreignField: "_id",
    //             as: "userrole"
    //         }
    //     },

    //     // 2️⃣ Unwind the roleDetails array(flat array in each document of users)
    //     { $unwind: "$userrole" },

    //     // 3️⃣ Group by role name
    //     {
    //         $group: {
    //             _id: "$userrole.name",
    //             count: { $sum: 1 }
    //         }
    //     },

    //     // 4️⃣ Sort by count descending
    //     { $sort: { count: -1 } },

    //     // rename fields
    //     {
    //         $project: {
    //             _id: 0,
    //             role: "$_id",
    //             count: 1
    //         }
    //     }
    // ])

    const userpopulate = await user.find().populate('role');

    res.status(200).json({ userpopulate })
};

module.exports = { getProducts, getProductById, createProduct, findProducts };