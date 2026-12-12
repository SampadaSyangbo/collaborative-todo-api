const express = require('express');
const controller = require('../controllers/taskController');
const { validateId, validateBody } = require('../middleware/validate');

const router = express.Router();

router.post('/', validateBody, controller.createTask);
router.get('/', controller.getTasks);
router.get('/:id', validateId, controller.getTask);
router.patch('/:id', validateId, validateBody, controller.updateTask);
router.delete('/:id', validateId, controller.deleteTask);

module.exports = router;
