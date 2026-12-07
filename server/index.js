const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Health & Academy Metadata Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    academy: 'SETU IAS',
    whatsapp: '+91 96996 89749',
    timestamp: new Date().toISOString()
  });
});

// Serve React static build in production
const clientDistPath = path.join(__dirname, '..', 'client', 'dist');
app.use(express.static(clientDistPath));

app.get('*', (req, res) => {
  res.sendFile(path.join(clientDistPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`=================================================`);
  console.log(`  SETU IAS Node.js Server running on port ${PORT}`);
  console.log(`  Open: http://localhost:${PORT}`);
  console.log(`=================================================`);
});
