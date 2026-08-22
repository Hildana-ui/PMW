import driver from "../connection";

async function getUser() {
    try {
        const queryResult = await driver.executeQuery(
            `
            MATCH (u:User)
            RETURN u
            `,
        )
        console.log("Successfully retrieved ", queryResult.records.length," records");
        return queryResult.records;
    } catch(err) {
        console.log("Error message: ", err);
    }
}