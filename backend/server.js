import app from "./src/index.js";
import driver from "./src/db/connection.js";

import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 3000;

const startServer = async() => {
    try {
        await driver.getServerInfo();
        console.log("Database connected successfully.");

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}...`);
        })
    } catch(err) {
        console.log("Failed to connect to the database: ", err);
        process.exit(1);
    }
}

process.on("SIGINT", async () => {
    console.log("\nStopping server and closing Neo4j connections...");
    await driver.close();
    process.exit(0);
});

startServer();



