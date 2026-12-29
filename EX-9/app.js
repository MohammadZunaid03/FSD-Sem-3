const express = require('express');
const { createStudentRoutes } = require('./routes/studentRoutes');

function createApp(students) {
  const app = express();
  app.use(express.json());
  app.use('/students', createStudentRoutes(students));
  app.use((req, res) => res.status(404).json({ error: 'Route not found.' }));
  // Express 5 forwards rejected async handlers to this middleware.
  app.use((error, req, res, next) => {
    if (error.type === 'entity.parse.failed') {
      return res.status(400).json({ error: 'Invalid JSON.' });
    }
    if (error.status === 413) return res.status(413).json({ error: 'Request too large.' });
    console.error('Request failed:', error.message);
    return res.status(500).json({ error: 'Internal server error.' });
  });
  return app;
}

module.exports = { createApp };
