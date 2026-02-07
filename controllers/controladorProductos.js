const pool = require('../config/db');

exports.getProductos = async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM productos');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.createProducto = async (req, res) => {
  const { nombre, precio, stock } = req.body;
  try {
    const { rows } = await pool.query(
      'INSERT INTO productos (nombre, precio, stock) VALUES ($1, $2, $3) RETURNING *',
      [nombre, precio, stock]
    );
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.updateProducto = async (req, res) => {
  const { id } = req.params;
  const { precio, stock } = req.body;

  try {
    const { rowCount } = await pool.query(
      'UPDATE productos SET precio = $1, stock = $2 WHERE id = $3',
      [precio, stock, id]
    );

    if (rowCount === 0) {
      return res.status(404).json({
        message: 'Producto no encontrado o sin cambios'
      });
    }

    res.json({
      message: 'Producto actualizado ',
      estado: 'actualizado',
      id,
      precio,
      stock
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.deleteProducto = async (req, res) => {
  const { id } = req.params;

  try {
    const { rowCount } = await pool.query(
      'DELETE FROM productos WHERE id = $1',
      [id]
    );

    if (rowCount === 0) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }
    
    res.json({ message: 'Producto eliminado', 
      estado: 'eliminado', id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'errores del servidor ' });
  }
};