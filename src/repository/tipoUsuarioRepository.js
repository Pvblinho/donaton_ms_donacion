const TipoUsuario = require('../model/tipoUsuario.js');

const getTipoUsuarioById = (id) => {
    return TipoUsuario.findByPk(id);
}

const createTipoUsuario = (tipo) => {
    return TipoUsuario.create(tipo);
}

const updateTipoUsuario = (id, tipo) => {
    return TipoUsuario.update(tipo, {
        where: { id }
    });
}

const deleteTipoUsuario = (id) => {
    return TipoUsuario.destroy({
        where: { id }
    });
}

const getAllTipoUsuarios = () => {
    return TipoUsuario.findAll();
}

module.exports = {
    getTipoUsuarioById,
    createTipoUsuario,
    updateTipoUsuario,
    deleteTipoUsuario,
    getAllTipoUsuarios
}