const express = require('express');
const cors = require('cors');
const pool = require('./config/db');
const app = express();

require('dotenv').config();

app.use(cors());
app.use(express.json());

const rutas = require('./routes/rutas');
app.use('/api/', rutas);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`El servidor esta corriendo en el puerto ${PORT}`);
});