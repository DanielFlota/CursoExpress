const { DataTypes } = require('sequelize');
const sequelize = require('../db/connection'); 

const Profile = sequelize.define('Profile', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    tableName: 'profiles', // Nombre real de tu tabla en la BD
    timestamps: false
});

module.exports = Profile;