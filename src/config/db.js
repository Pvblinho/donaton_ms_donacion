const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(process.env.DB_URL, {
    dialect: 'postgres',
    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: false
        }
    },
    logging: false
});

module.exports = sequelize;

const User = require('../model/user');
const Categoria = require('../model/categoria');
const Donacion = require('../model/donacion');
const TipoUsuario = require('../model/tipoUsuario');

User.hasMany(Donacion, { foreignKey: 'usuarioId' });
Donacion.belongsTo(User, { foreignKey: 'usuarioId' });
Categoria.hasMany(Donacion, { foreignKey: 'categoriaId' });
Donacion.belongsTo(Categoria, { foreignKey: 'categoriaId' });
TipoUsuario.hasMany(User, { foreignKey: 'tipoUsuarioId' });
User.belongsTo(TipoUsuario, { foreignKey: 'tipoUsuarioId' });

sequelize.sync()
    .then(() => {
        console.log('Base de datos sincronizada correctamente.');
    })
    .catch((error) => {
        console.error('Error al sincronizar la base de datos:', error);
    }); 