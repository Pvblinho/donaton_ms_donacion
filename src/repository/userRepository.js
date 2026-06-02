const User = require('../model/user.js');

const getUserById = (id) => {
    return User.findByPk(id);
}

const createUser = (user) => {
    return User.create(user);
}

const updateUser = (id, user) => {
    return User.update(user, {
        where: { id }
    });
}

const deleteUser = (id) => {
    return User.destroy({
        where: { id }
    });
}

const getAllUsers = () => {
    return User.findAll();
}

module.exports = {
    getUserById,
    createUser,
    updateUser,
    deleteUser,
    getAllUsers
}