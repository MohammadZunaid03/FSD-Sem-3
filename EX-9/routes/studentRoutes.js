const express = require('express');
const { createStudentController } = require('../controllers/studentController');

function createStudentRoutes(students) {
  const router = express.Router();
  const controller = createStudentController(students);
  router.post('/', controller.create);
  router.get('/', controller.list);
  router.put('/:id', controller.update);
  router.delete('/:id', controller.remove);
  return router;
}

module.exports = { createStudentRoutes };
