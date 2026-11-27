const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Read data/heroes.csv into an array of objects.
// First line = header (column names), every other line = one record.
function readHeroes() {
  const text = fs.readFileSync(path.join(__dirname, 'data', 'heroes.csv'), 'utf-8');
  const lines = text.trim().split('\n');
  const header = lines[0].split(',');
  return lines.slice(1).map((line) => {
    const values = line.split(',');
    const row = {};
    header.forEach((key, i) => {
      row[key] = values[i];
    });
    return row;
  });
}

// Home page: show the roster as an HTML table
app.get('/', (req, res) => {
  const heroes = readHeroes();
  let rows = '';
  heroes.forEach((h) => {
    rows +=
      '<tr><td>' + h.id + '</td><td>' + h.name + '</td><td>' + h.role +
      '</td><td>' + h.power + '</td><td>' + h.wins + '</td></tr>';
  });
  res.send(
    '<h1>Arena Architects &mdash; Hero Roster</h1>' +
    '<table border="1" cellpadding="6">' +
    '<tr><th>ID</th><th>Name</th><th>Role</th><th>Power</th><th>Wins</th></tr>' +
    rows +
    '</table>'
  );
});

// YOUR task adds /export here (see the worksheet)

app.listen(PORT, () => {
  console.log('CSV starter running at http://localhost:' + PORT);
});
