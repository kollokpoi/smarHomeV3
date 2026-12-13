import "dotenv/config";

import logger from "./utils/logger.js";

import { connectDatabase } from "./database/index.js";

import server from "./server.js";


const PORT =
    process.env.PORT || 3000;


async function start() {

    try {
        await connectDatabase();
        server.listen(
            PORT,
            () => {
                logger.info(
                    `HTTP/WebSocket server started on ${PORT}`
                );
            }
        );
    } catch(error) {
        logger.error(
            "Startup error",
            {
                error
            }
        );
        process.exit(1);
    }
}


start();