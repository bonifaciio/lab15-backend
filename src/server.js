const http = require('http');
const app = require('./app');
const sequelize = require('./config/database');
require('./models');
const { seedInitialData } = require('./seed/initialData');
const { getDbErrorCode, isRecoverableDbError } = require('./utils/db-error');

const PORT = process.env.PORT || 3001;

const listen = () => {
    const server = http.createServer(app);

    server.once('error', (error) => {
        console.error(`No se pudo iniciar el servidor en el puerto ${PORT}:`, error.message);
        process.exit(1);
    });

    server.listen(PORT, () => {
        console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
};

const startServer = async () => {
    try {
        await sequelize.authenticate();
        console.log('Conexión a la base de datos establecida');

        await sequelize.sync({ alter: true });
        console.log('Modelos sincronizados');

        await seedInitialData();
        console.log('Datos iniciales verificados');

        listen();
    } catch (error) {
        const dbErrorCode = getDbErrorCode(error);

        if (isRecoverableDbError(error)) {
            const connectionInfo = sequelize.connectionInfo || {};

            console.error(
                `No se pudo conectar a MySQL en ${connectionInfo.host || process.env.DB_HOST}:${connectionInfo.port || process.env.DB_PORT}. ` +
                'Revisa la conexión antes de iniciar la API.'
            );
        }

        console.error('Error al iniciar el servidor:', error);
        process.exit(1);
    }
};

startServer();
