const { Router } = require('express');
const router = Router();

// Temporary sample route (replace with modules soon)
router.get('/hello', (req, res) => {
    res.json({ message: 'Welcome to ClothingOps API v1' });
});

router.use('/products', require('./product.routes'));
router.use('/auth', require('./auth.routes'));

module.exports = router;
