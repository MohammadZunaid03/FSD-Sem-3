const express = require('express');
const fs = require('node:fs');
const path = require('node:path');
const app = express();

function servePage(file) {
  return (req, res) => {
    fs.readFile(path.join(__dirname, file), 'utf8', (error, html) => {
      if (error) return res.status(500).send(`Error reading ${file}`);
      res.type('html').send(html);
    });
  };
}

app.get('/', servePage('HOME.HTML'));
app.get('/about', servePage('ABOUT.HTML'));
app.get('/contact', servePage('CONTACT.HTML'));
app.listen(3000, () => console.log('Server running at http://localhost:3000'));
