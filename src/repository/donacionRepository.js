const Donacion = require('../model/donacion.js');

const getDonacionById = (id) => {
    return Donacion.findByPk(id);
}

const createDonacion = (donacion) => {
    return Donacion.create(donacion);
}

const updateDonacion = (id, donacion) => {
    return Donacion.update(donacion, {
        where: { id }
    });
}

const deleteDonacion = (id) => {
    return Donacion.destroy({
        where: { id }
    });
}

const getAllDonaciones = () => {
    return Donacion.findAll();
}

module.exports = {
    getDonacionById,
    createDonacion,
    updateDonacion,
    deleteDonacion,
    getAllDonaciones
}