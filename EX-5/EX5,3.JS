const express = require('express');
const app = express();

let students = [
  { id: 1, name: 'Rahul', branch: 'CSE' },
  { id: 2, name: 'Aman', branch: 'IT' }
];

app.get('/students', (req, res) => res.json(students));
app.delete('/students/:id', (req, res) => {
  const id = Number(req.params.id);
  const student = students.find(item => item.id === id);
  if (!student) return res.status(404).json({ message: 'Student not found' });
  students = students.filter(item => item.id !== id);
  res.json({ message: 'Student deleted successfully', student });
});
app.listen(3000, () => console.log('Server running at http://localhost:3000'));
