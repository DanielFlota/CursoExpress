const { DataTypes } = require('sequelize');
const sequelize = require('../db/connection');

const State = sequelize.define('State', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    abreviacion: {
        type: DataTypes.STRING(10)
    },
    activo: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }
}, {
    tableName: 'states',
    timestamps: false
});

module.exports = { State };