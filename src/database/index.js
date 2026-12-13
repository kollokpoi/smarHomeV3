import sequelize from "./sequelize.js";

import "./models/index.js";

export async function connectDatabase() {
    try {
        await sequelize.authenticate();
        console.log("Database connected");
        await sequelize.sync({
            alter: true
        });
        console.log("Models synchronized");
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}