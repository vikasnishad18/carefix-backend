const router = require('express').Router();
const { getServices, createService } = require('../controllers/serviceController');
const { protect } = require('../middleware/auth');

router.get('/', getServices);
router.post('/', protect, createService); // admin protected (simple protect only)

module.exports = router;
