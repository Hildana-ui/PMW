import driver from "../connection";


async function getMedia(type) {

    try{
        const queryResult = await driver.executeQuery(
            `
                MATCH (m:Media)
                WHERE $type in labels(m)
                RETURN m
            `,
            { type }
        );
        console.log("Successfully fetched ",queryResult.records.length, " records");
        return queryResult.records;
    } catch(err) {
        console.log("Error: ", err);
    }
}

async function getMediaByTitle(title) {
    try {
        const queryResult = await driver.executeQuery(
            `
                MATCH (m:Media)
                WHERE m.title = $title
                RETURN m
            `, 
            { title }
        )
        console.log("Successfully fetched ",queryResult.records.length, " records");
        return queryResult.records;
    } catch(err) {
        console.log("Error message: ", err)
    }
}

async function getMediaByTone(tone) {
    try{
        const queryResult = await driver.executeQuery(
            `
                MATCH (m:Media)
                WHERE m.tone = $tone
                RETURN m
            `,
            { tone }
        );
        console.log("Successfully fetched ", queryResult.records.length," records");
        return queryResult.records;
    } catch(err){
        console.log("Error message: ", err);
    }
}

async function getMediaByGenre(genre) {
    try{
        const queryResult = await driver.executeQuery(
            `
                MATCH (m:Media)
                WHERE m.genre = $genre
                RETURN m
            `,
            { genre}
        )
        console.log("Successfully fetched ", queryResult.records.length," records");
        return queryResult.records;
    } catch(err){
        console.log("Error message: ", err);
    }
}

async function getMediaByType(type){
    try {
        const queryResult = await driver.executeQuery(
            `
            MATCH (m:Media)
            WHERE m.type = $type
            RETURN m
            `,
            { type }
        )
        console.log("Successfully fetched ", queryResult.records.length," records");
        return queryResult.records;
    } catch(err){
        console.log("Error message: ", err);
    }
}


async function getWatching(type) {
    try {
        const queryResult = await driver.executeQuery(
            `
            MATCH (u:User)-[:WATCHING]->(m:Media)
            WHERE $type in labels(m)
            RETURN m
            `,
            { type }
        )
        console.log("Successfully fetched ", queryResult.records.length," records");
        return queryResult.records;
    } catch(err){
        console.log("Error message: ", err);
    }
}

async function getDropped(type) {
    try {
        const queryResult = await driver.executeQuery(
            `
            MATCH (u:User)-[:DROPPED]->(m:Media)
            WHERE $type in labels(m)
            RETURN m
            `,
            { type }
        )
        console.log("Successfully fetched ", queryResult.records.length," records");
        return queryResult.records;
    } catch(err){
        console.log("Error message: ", err);
    }
}

async function getToWatch(type) {
    try {
        const queryResult = await driver.executeQuery(
            `
            MATCH (u:User)-[:TO_WATCH]->(m:Media)
            WHERE $type in labels(m)
            RETURN m
            `,
            { type }
        )
        console.log("Successfully fetched ", queryResult.records.length," records");
        return queryResult.records;
    } catch(err){
        console.log("Error message: ", err);
    }
}

async function getWatched(type) {
    try {
        const queryResult = await driver.executeQuery(
            `
            MATCH (u:User)-[:WATCHED]->(m:Media)
            WHERE $type in labels(m)
            RETURN m
            `,
            { type }
        )
        console.log("Successfully fetched ", queryResult.records.length," records");
        return queryResult.records;
    } catch(err){
        console.log("Error message: ", err);
    }
}

async function getRecommendation(recommendation) {
    try {
        const queryResult = await driver.executeQuery(
            `
            MATCH (u:User)-[w:WATCHED]->(m:Media)
            WHERE w.recommendation >= $recommendation
            RETURN m
            `,
            { recommendation }
        )
        console.log("Successfully fetched ", queryResult.records.length," records");
        return queryResult.records;
    } catch(err){
        console.log("Error message: ", err);
    }
}

async function getPriority(priority) {
    try {
        const queryResult = await driver.executeQuery(
            `
            MATCH (u:User)-[t:TO_WATCH]->(m:Media)
            WHERE t.priority >= $priority
            RETURN m
            `,
            { priority }
        )
        console.log("Successfully fetched ", queryResult.records.length," records");
        return queryResult.records;
    } catch(err){
        console.log("Error message: ", err);
    }
}

async function getSeriesInfoByTitle(title) {
    try {
        const queryResult = await driver.executeQuery(
            `
            MATCH (s:Series)
            WHERE s.title = $title
            RETURN s.ssn, s.no_of_ep AS episodes
            `,
            { title }
        )
        console.log("Successfully fetched ", queryResult.records.length," records");
        return queryResult.records;
    } catch(err){
        console.log("Error message: ", err);
    }
}