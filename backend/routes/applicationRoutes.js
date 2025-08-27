const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { submitApplication, getAllApplications, getApplicationByCnic, updateApplicationStatus, deleteApplication, getApplicationsByStatus } = require('../controllers/applicationController');


const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'public/uploads'),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});

const upload = multer({ storage });


router.post('/submit', upload.single('image'), submitApplication);

router.get('/', getAllApplications);
router.get('/status/:cnic', getApplicationByCnic);
router.get('/filter/:status', getApplicationsByStatus);
router.put('/:id/status', updateApplicationStatus);
router.delete('/:id', deleteApplication);

module.exports = router;
