const { Sequelize } = require('sequelize');
require('dotenv').config();

const databaseUrl = process.env.DB_URL ||
    process.env.MYSQL_PUBLIC_URL ||
    process.env.DATABASE_URL ||
    process.env.MYSQL_URL;

const databaseConfig = databaseUrl
    ? {
        url: databaseUrl
    }
    : {
        database: process.env.DB_NAME || process.env.MYSQLDATABASE || process.env.MYSQL_DATABASE,
        username: process.env.DB_USER || process.env.MYSQLUSER || process.env.MYSQL_USER,
        password: process.env.DB_PASSWORD || process.env.MYSQLPASSWORD || process.env.MYSQL_ROOT_PASSWORD,
        host: process.env.DB_HOST || process.env.MYSQLHOST || process.env.MYSQL_HOST,
        port: process.env.DB_PORT || process.env.MYSQLPORT || process.env.MYSQL_PORT
    };

const requiredConfig = databaseUrl
    ? ['url']
    : ['database', 'username', 'password', 'host', 'port'];
const missingConfig = requiredConfig.filter((key) => !databaseConfig[key]);

if (missingConfig.length > 0) {
    throw new Error(`Faltan variables de entorno para la base de datos: ${missingConfig.join(', ')}`);
}

const options = {
    dialect: 'mysql',
    logging: false,
    dialectOptions: {
        connectTimeout: 10000
    },
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
};

const sequelize = databaseUrl
    ? new Sequelize(databaseConfig.url, options)
    : new Sequelize(
        databaseConfig.database,
        databaseConfig.username,
        databaseConfig.password,
        {
            ...options,
            host: databaseConfig.host,
            port: Number(databaseConfig.port)
        }
    );

sequelize.connectionInfo = databaseUrl
    ? { source: 'URL pública/variable URL', host: new URL(databaseUrl).hostname, port: new URL(databaseUrl).port }
    : {
        source: 'variables separadas',
        host: databaseConfig.host,
        port: databaseConfig.port
    };

module.exports = sequelize;
