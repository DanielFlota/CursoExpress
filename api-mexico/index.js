// 📝 1. IMPORTACIONES E INICIALIZACIÓN
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const cors = require('cors');
// 🎯 Importamos la configuración global, incluyendo el puerto
const { PORT } = require("./config"); 
// Importamos el archivo JSON de Swagger
const swaggerFile = require('./swagger-output.json'); 

const app = express();
// ❌ La línea 'const PORT = 3000;' se elimina porque ahora se importa de './config'

const sequelize = require('./db/connection');

// Importar modelos
const { Profile } = require('./models/ProfileModel');
const { State } = require('./models/StateModel');
const { Category } = require('./models/CategoryModel');
const { New } = require('./models/NewModel');
const { User } = require('./models/UserModel');

// Definir asociaciones
// Un perfil puede tener muchos usuarios
Profile.hasMany(User, { as: 'usuarios', foreignKey: 'perfil_id' });
// Un usuario pertenece a un perfil
User.belongsTo(Profile, { as: 'perfil', foreignKey: 'perfil_id' });

// Una categoría puede tener muchas noticias
Category.hasMany(New, { as: 'noticias', foreignKey: 'categoria_id' });
// Una noticia pertenece a una categoría
New.belongsTo(Category, { as: 'categoria', foreignKey: 'categoria_id' });

// Un estado puede tener muchas noticias
State.hasMany(New, { as: 'noticias', foreignKey: 'estado_id' });
// Una noticia pertenece a un estado
New.belongsTo(State, { as: 'estado', foreignKey: 'estado_id' });

// Un usuario puede crear muchas noticias
User.hasMany(New, { as: 'noticias', foreignKey: 'usuario_id' });
// Una noticia es creada por un usuario
New.belongsTo(User, { as: 'usuario', foreignKey: 'usuario_id' });

// ✨ 2. MIDDLEWARE
app.use(cors()); 
// 🎯 MODIFICADO: Aumentar el límite de tamaño del cuerpo de la solicitud a 50mb
app.use(express.json({limit: '50mb'})); 

// 🚀 RUTA PARA LA DOCUMENTACIÓN DE SWAGGER
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerFile));

// Exportar Rutas
const profile_routes = require('./routes/ProfileRoute');
const state_routes = require('./routes/StateRoute');
const category_routes = require('./routes/CategoryRoute');
const new_routes = require('./routes/NewRoute');
const user_routes = require('./routes/UserRoute');
const auth_routes = require('./routes/AuthRoute');


// Usar las rutas
app.use('/api', profile_routes);
app.use('/api', state_routes);
app.use('/api', category_routes);
app.use('/api', new_routes);
app.use('/api', user_routes);
app.use('/api', auth_routes);

// Función para iniciar la aplicación después de conectar la BD
async function startServer() {
    try {
        // 1. Probar la conexión a la base de datos
        // NOTA: Si 'connection.js' ya tiene el .authenticate(), puedes omitir esta línea
        await sequelize.authenticate(); 
        console.log('✅ Conexión a la base de datos establecida correctamente.');

        // 2. Iniciar el listener de Express
        // 🎯 Usamos el PORT importado de config.js
        app.listen(PORT, () => {
            console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
            console.log(`📄 Documentación de API disponible en http://localhost:${PORT}/api-docs`);
        });

    } catch (error) {
        // Mostrar error detallado si la conexión falla
        console.error('❌ ERROR AL CONECTAR LA BASE DE DATOS O INICIAR EL SERVIDOR:', error.message);
        process.exit(1); // Detener el proceso si la BD falla
    }
}

// Llamar a la función para iniciar la API
startServer();

// 💡 EXPORTACIÓN ESTÁNDAR: Permite que otros archivos (ej. testing) importen la instancia 'app'
module.exports = app;