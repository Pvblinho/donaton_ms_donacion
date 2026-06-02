const express = require('express');
const db = require('../config/db.js');
const verifyToken = require('../middleware/auth.js');
const donacionController = require('../controller/donacionController.js');

const router = express.Router();

router.use(verifyToken);

// get /donaciones listar todas las donaciones
router.get('/', donacionController.getDonacionById);

//get /donaciones/:id obtener una donacion por id
router.get('/:id', donacionController.getDonacionById);

//post /donaciones crear una nueva donacion
router.post('/', verifyToken, donacionController.createDonacion);

//put /donaciones/:id actualizar una donacion por id
router.put('/:id', verifyToken, donacionController.updateDonacion);

//delete /donaciones/:id eliminar una donacion por id
router.delete('/:id', verifyToken, donacionController.deleteDonacion);

module.exports = router;