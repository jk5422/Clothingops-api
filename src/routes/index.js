const { Router } = require('express');
const multer = require('multer');
const router = Router();
const path = require('path');
const fs = require('fs');

// Temporary sample route (replace with modules soon)
router.get('/hello', (req, res) => {
    res.json({ message: 'Welcome to ClothingOps API v1' });
});



// create uploads folder if not exists
// const uploadDir = path.join(__dirname, 'uploads');
// if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        try {
            const uploadDir = path.join(__dirname, 'uploads');
            if (!fs.existsSync(uploadDir)) {
                // If folder does not exist, throw error
                return cb(new Error('Upload folder does not exist'));
            }
            cb(null, uploadDir);
        } catch (err) {
            cb(err);
        }
    },
    filename: function (req, file, cb) {
        try {
            cb(null, Date.now() + '-' + file.originalname);
        } catch (err) {
            cb(err);
        }
    }
});


const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true); // accept file
        } else {
            cb(new Error('Only images are allowed')); // reject file
        }
    },
    limits: { fileSize: 1 * 1024 * 1024 } // 5 MB
});


router.post('/upload', upload.single('myfile'), (req, res) => {
    res.send({ msg: "file uploaded" })
})


router.use('/products', require('./product.routes'));
router.use('/auth', require('./auth.routes'));

module.exports = router;
