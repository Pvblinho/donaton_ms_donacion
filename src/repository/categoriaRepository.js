const Categoria = require('../model/categoria.js');

const getCategoriaById = (id) => {
    return Categoria.findByPk(id);
}

const createCategoria = (categoria) => {
    return Categoria.create(categoria);
}

const updateCategoria = (id, categoria) => {
    return Categoria.update(categoria, {
        where: { id }
    });
}

const deleteCategoria = (id) => {
    return Categoria.destroy({
        where: { id }
    });
}

const getAllCategorias = () => {
    return Categoria.findAll();
}

module.exports = {
    getCategoriaById,
    createCategoria,
    updateCategoria,
    deleteCategoria,
    getAllCategorias
}