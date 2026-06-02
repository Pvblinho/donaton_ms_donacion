const express = require('express');
const db = require('../config/db.js');
const verifyToken = require('../middleware/auth.js');
const categoriaController = require('../controller/categoriaController.js');

const router = express.Router();

router.use(verifyToken);

// get /categorias listar todas las categorias
router.get('/', categoriaController.getCategoriaById);

//get /categorias/:id obtener una categoria por id
router.get('/:id', categoriaController.getCategoriaById);

//post /categorias crear una nueva categoria
router.post('/', verifyToken, categoriaController.createCategoria);

//put /categorias/:id actualizar una categoria por id
router.put('/:id', verifyToken, categoriaController.updateCategoria);

//delete /categorias/:id eliminar una categoria por id
router.delete('/:id', verifyToken, categoriaController.deleteCategoria);

module.exports = router;