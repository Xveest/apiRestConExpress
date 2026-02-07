const express = require('express');
const router = express.Router();
require('dotenv').config();
const controladorProductos = require('../controllers/controladorproductos');

router.get('/productos', controladorProductos.getProductos);
router.post('/productos', controladorProductos.createProducto);
router.put('/productos/:id', controladorProductos.updateProducto);
router.delete('/productos/:id', controladorProductos.deleteProducto);



module.exports = router;