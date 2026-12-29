const { ObjectId } = require('mongodb');
const { validateStudent } = require('../models/Student');

// The collection is supplied after the server connects to MongoDB.
function createStudentController(students) {
  function validId(req, res) {
    if (!/^[a-fA-F0-9]{24}$/.test(req.params.id)) {
      res.status(400).json({ error: 'Invalid student ID.' });
      return false;
    }
    return true;
  }

  return {
    async create(req, res) {
      const { student, error } = validateStudent(req.body);
      if (error) return res.status(400).json({ error });
      const result = await students.insertOne(student);
      return res.status(201).json({ _id: result.insertedId, ...student });
    },
    async list(req, res) {
      return res.json(await students.find({}).toArray());
    },
    async update(req, res) {
      if (!validId(req, res)) return;
      const { student, error } = validateStudent(req.body);
      if (error) return res.status(400).json({ error });
      const updated = await students.findOneAndUpdate(
        { _id: new ObjectId(req.params.id) },
        { $set: student },
        { returnDocument: 'after' }
      );
      if (!updated) return res.status(404).json({ error: 'Student not found.' });
      return res.json(updated);
    },
    async remove(req, res) {
      if (!validId(req, res)) return;
      const result = await students.deleteOne({ _id: new ObjectId(req.params.id) });
      if (!result.deletedCount) return res.status(404).json({ error: 'Student not found.' });
      return res.json({ message: 'Student deleted.' });
    }
  };
}

module.exports = { createStudentController };
