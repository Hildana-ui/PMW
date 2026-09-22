import driver from "../connection.js";

export async function getAllMedia(){
    try {
        const queryResult = await driver.executeQuery(
           `
                MATCH (m:Media)
                RETURN m
            ` 
        );
        console.log("Successfully fetched ", queryResult.records.length, " records.");
        return queryResult.records.map(record => {
            const node = record.get("m");
            return node.properties;
        });

        
    } catch(err) {
        console.log("Error: ", err);
    }
}


export async function getMedia(mediaType, contentType, tone, genre) {

    try{
        const queryResult = await driver.executeQuery(
            `
                MATCH (m:Media)
                WHERE ($mediaType IS NULL OR $mediaType IN labels(m)) AND ($contentType IS NULL OR m.type = $contentType) AND ($tone IS NULL OR $tone IN m.tone) AND ($genre IS NULL OR $genre IN m.genre)
                RETURN m
            `,
            { mediaType, contentType, tone, genre }
        );
        console.log("Successfully fetched ",queryResult.records.length, " records");
        return queryResult.records.map(record => {
            const node = record.get("m");
            return node.properties;
        });
    } catch(err) {
        console.log("Error: ", err);
    }
}

export async function getMediaByTitle(title) {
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

// export async function getMediaByTone(tone) {
//     try{
//         const queryResult = await driver.executeQuery(
//             `
//                 MATCH (m:Media)
//                 WHERE m.tone = $tone
//                 RETURN m
//             `,
//             { tone }
//         );
//         console.log("Successfully fetched ", queryResult.records.length," records");
//         return queryResult.records;
//     } catch(err){
//         console.log("Error message: ", err);
//     }
// }

// export async function getMediaByGenre(genre) {
//     try{
//         const queryResult = await driver.executeQuery(
//             `
//                 MATCH (m:Media)
//                 WHERE m.genre = $genre
//                 RETURN m
//             `,
//             { genre}
//         )
//         console.log("Successfully fetched ", queryResult.records.length," records");
//         return queryResult.records;
//     } catch(err){
//         console.log("Error message: ", err);
//     }
// }

// export async function getMediaByType(type){
//     try {
//         const queryResult = await driver.executeQuery(
//             `
//             MATCH (m:Media)
//             WHERE m.type = $type
//             RETURN m
//             `,
//             { type }
//         )
//         console.log("Successfully fetched ", queryResult.records.length," records");
//         return queryResult.records;
//     } catch(err){
//         console.log("Error message: ", err);
//     }
// }


const statusListWhere = `
    ($mediaType IS NULL OR $mediaType IN labels(m))
    AND ($contentType IS NULL OR toLower(m.type) = toLower($contentType))
`;

export async function getWatching(mediaType = null, contentType = null) {
    try {
        const queryResult = await driver.executeQuery(
            `
            MATCH (u:User)-[:WATCHING]->(m:Media)
            WHERE ${statusListWhere}
            RETURN m
            `,
            { mediaType, contentType }
        );
        console.log("Successfully fetched ", queryResult.records.length, " records");
        return queryResult.records.map(record => {
            const node = record.get("m");
            return node.properties;
        });
    } catch (err) {
        console.log("Error message: ", err);
    }
}

export async function getWatchingByContent(contentType) {
    return getWatching(null, contentType);
}

export async function getWatchedByContent(contentType) {
    return getWatched(null, contentType);
}

export async function getToWatchByContent(contentType) {
    return getToWatch(null, contentType);
}

export async function getDroppedByContent(contentType) {
    return getDropped(null, contentType);
}

export async function getDropped(mediaType = null, contentType = null) {
    try {
        const queryResult = await driver.executeQuery(
            `
            MATCH (u:User)-[:DROPPED]->(m:Media)
            WHERE ${statusListWhere}
            RETURN m
            `,
            { mediaType, contentType }
        );
        console.log("Successfully fetched ", queryResult.records.length, " records");
        return queryResult.records.map(record => {
            const node = record.get("m");
            return node.properties;
        });
    } catch (err) {
        console.log("Error message: ", err);
    }
}

export async function getToWatch(mediaType = null, contentType = null) {
    try {
        const queryResult = await driver.executeQuery(
            `
            MATCH (u:User)-[:TO_WATCH]->(m:Media)
            WHERE ${statusListWhere}
            RETURN m
            `,
            { mediaType, contentType }
        );
        console.log("Successfully fetched ", queryResult.records.length, " records");
        return queryResult.records.map(record => {
            const node = record.get("m");
            return node.properties;
        });
    } catch (err) {
        console.log("Error message: ", err);
    }
}

export async function getWatched(mediaType = null, contentType = null) {
    try {
        const queryResult = await driver.executeQuery(
            `
            MATCH (u:User)-[:WATCHED]->(m:Media)
            WHERE ${statusListWhere}
            RETURN m
            `,
            { mediaType, contentType }
        );
        console.log("Successfully fetched ", queryResult.records.length, " records");
        return queryResult.records.map(record => {
            const node = record.get("m");
            return node.properties;
        });
    } catch (err) {
        console.log("Error message: ", err);
    }
}

export async function getRecommendation(recommendation) {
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

export async function getPriority(priority) {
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

export async function getSeriesInfoByTitle(title) {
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

export async function getAllWatched() {
    try {
        const queryResult = await driver.executeQuery(
            `
            MATCH (u:User)-[:WATCHED]->(m:Media)
            RETURN m
            `
        )


        console.log("Successfully fetched: ", queryResult.records.length, " records.");
        return queryResult.records.map(record => {
            const node = record.get("m");
            return node.properties;
        });
    } catch(err) {
        console.log("Error: ", err);
    }
    
}

export async function getAllWatching() {
    try {
        const queryResult = await driver.executeQuery(
            `
            MATCH (u:User)-[:WATCHING]->(m:Media)
            RETURN m
            `
        )

        console.log("Successfully fetched: ", queryResult.records.length, " records.");
        return queryResult.records.map(record => {
            const node = record.get("m");
            return node.properties;
        });
    } catch(err) {
        console.log("Error: ", err);
    }
}

export async function getAllDropped() {
    try {
        const queryResult = await driver.executeQuery(
            `
            MATCH (u:User)-[:DROPPED]->(m:Media)
            RETURN m
            `
        )

        console.log("Successfully fetched: ", queryResult.records.length, " records.");
        return queryResult.records.map(record => {
            const node = record.get("m");
            return node.properties;
        });
    } catch(err) {
        console.log("Error: ", err);
    }
}

export async function getAllToWatch() {
    try {
        const queryResult = await driver.executeQuery(
            `
            MATCH (u:User)-[:TO_WATCH]->(m:Media)
            RETURN m
            `
        )

        console.log("Successfully fetched: ", queryResult.records.length, " records.");
        return queryResult.records.map(record => {
            const node = record.get("m");
            return node.properties;
        });
    } catch(err) {
        console.log("Error: ", err);
    }
}

export async function displaySearch() {
    try {
        const queryResult = await driver.executeQuery(
            `
                MATCH (m:Media)
                RETURN m
                ORDER BY rand()
                LIMIT 25
            `
        )
        console.log("Successfully fetched: ", queryResult.records.length, " records.");
        return queryResult.records.map(record => {
            const node = record.get("m");
            return node.properties;
        });
    } catch(err) {
        console.log("Error", err)
    }
}

export async function searchResult(title) {
    try{
        const queryResult = await driver.executeQuery(
            `
                MATCH (m:Media)
                WHERE toLower(m.title)  = toLower($title)
                RETURN m
            `,
            { title }
        )

        console.log("Successfully fetched: ", queryResult.records.length, " records.");
        return queryResult.records.map(record => {
            const node = record.get("m");
            return node.properties;
        })
    } catch(err) {
        console.log("Error ", err)
    }
}