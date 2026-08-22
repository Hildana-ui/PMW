import neo4j from 'neo4j-driver'; //Imports the neo4j driver

console.log(process.env.DB_URI);

const URI = process.env.DB_URI;
const USER = process.env.DB_USER;
const PASSWORD = process.env.DB_PASSWORD;

let driver;

try {
    driver = neo4j.driver(URI, neo4j.auth.basic(USER, PASSWORD)); //Connecting credentials to db
    let session = driver.session({ database:process.env.DB_NAME })

    const serverInfo = await driver.getServerInfo();

    console.log("Connection Established");
    console.log(serverInfo)
} catch (err) {
    console.log(`Connection error\n${err}\nCause: ${err.cause}`);
    await driver.close();
}


export default driver;