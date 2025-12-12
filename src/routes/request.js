const router = require('express').Router();
const { createRequest, getMyRequests } = require('../controllers/requestController');
const { protect } = require('../middleware/auth');

router.post('/', protect, createRequest);
router.get('/me', protect, getMyRequests);

module.exports = router;
