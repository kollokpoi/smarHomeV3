export default {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_NAME,
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    dialect: "postgres",

    logging: false,

    define: {
        freezeTableName: true,
        underscored: true,
        timestamps: true
    }
};