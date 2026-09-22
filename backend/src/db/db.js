import driver from "./connection.js";

let user = await driver.executeQuery(`
        CREATE (u:User {name: $name})
        `,
        { name: "Hildana"}
)

export async function createMediaMovie( status,rating, title, contentType, genre, duration, url, description, tone) {
  
    let movie;
    if (status === "watched") {
        movie = await driver.executeQuery(`
            MATCH (u:User {name: "Hildana"})
            CREATE (u)-[:WATCHED {recommendation: $rating}]->(m:Media:Movie {id: randomUUID(), title: $title, type: $contentType, genre: $genre, duration: $duration, image:$url, description: $description, tone: $tone})
            `,
            {rating, title, contentType, genre, duration, url, description,tone}
        )
    } else if (status === "watching") {
        movie = await driver.executeQuery(`
            MATCH (u:User {name: "Hildana"})
            CREATE (u)-[:WATCHING]->(m:Media:Movie {id: randomUUID(), title: $title, type: $contentType, genre: $genre, duration: $duration, image:$url, description: $description, tone: $tone})
            `,
            { title, contentType, genre, duration, url, description,tone}
        )
    } else if (status === "dropped") {
        movie = await driver.executeQuery(`
            MATCH (u:User {name: "Hildana"})
            CREATE (u)-[:DROPPED]->(m:Media:Movie {id: randomUUID(), title: $title, type: $contentType, genre: $genre, duration: $duration, image:$url, description: $description, tone: $tone})
            `,
            { title, contentType, genre, duration, url, description,tone}
        )
    } else if (status === "to-watch"){
        movie = await driver.executeQuery(`
            MATCH (u:User {name: "Hildana"})
            CREATE (u)-[:TO_WATCH {priority: $rating}]->(m:Media:Movie {id: randomUUID(), title: $title, type: $contentType, genre: $genre, duration: $duration, image:$url, description: $description, tone: $tone})
            `,
            {rating, title, contentType, genre, duration, url, description,tone}
        )
    } else {
        console.log("Status Unknown.")
    }
    if (!movie) {
        return;
    }

    console.log("Successfully added movie!!!");

    return movie.records.map(record => {
        const node = record.get("m");
        return node.properties;
    });

    
}

export async function createMediaSeries( status, rating, title, contentType, genre, ssn, episode, url, description, tone) {
    let series;

    if (status === "watched") {
        series = await driver.executeQuery(`
            MATCH (u:User {name: "Hildana"})
            CREATE (u)-[:WATCHED {recommendation: $rating}]->(s:Media:Series {id: randomUUID(), title: $title, type: $contentType, genre: $genre, ssn: $ssn, no_of_ep: $episode, image:$url, description: $description, tone: $tone})
            `,
            { rating, title, contentType, genre,ssn, episode, url, description, tone}
        )

    } else if (status === "watching") {
        series = await driver.executeQuery(`
            MATCH (u:User {name: "Hildana"})
            CREATE (u)-[:WATCHING]->(s:Media:Series {id: randomUUID(), title: $title, type: $contentType, genre: $genre, ssn: $ssn, no_of_ep: $episode, image:$url, description: $description, tone: $tone})
            `,
            { title, contentType, genre,ssn, episode, url, description, tone}
        )
    } else if (status === "dropped") {
        series = await driver.executeQuery(`
            MATCH (u:User {name: "Hildana"})
            CREATE (u)-[:DROPPED]->(s:Media:Series {id: randomUUID(), title: $title, type: $contentType, genre: $genre, ssn: $ssn, no_of_ep: $episode, image:$url, description: $description, tone: $tone})
            `,
            { title, contentType, genre,ssn, episode, url, description, tone}
        )
    } else if (status === "to-watch"){
        series = await driver.executeQuery(`
            MATCH (u:User {name: "Hildana"})
            CREATE (u)-[:TO_WATCH {priority: $rating}]->(s:Media:Series {id: randomUUID(), title: $title, type: $contentType, genre: $genre, ssn: $ssn, no_of_ep: $episode, image:$url, description: $description, tone: $tone})
            `,
            {rating, title, contentType, genre,ssn, episode, url, description, tone}
        )
    } else {
        console.log("Status Unknown.")
    }

    if (!series) {
        return;
    }

    console.log("Successfully added series!!");

    return series.records.map(record => {
        const node = record.get("m");
        return node.properties;
    });

}

let watched = await driver.executeQuery(`
    MATCH (u:User {name: $name})
    MATCH (m:Media {title: $title})
    CREATE (u)-[:WATCHED {recommendation: $recommendation}]->(m)
    `,
    { name: "Hildana", title: "Your Name", recommendation: 10}
)

let dropped = await driver.executeQuery(`
    MATCH (u:User {name: $name})
    MATCH (m:Media {title: $title})
    CREATE (u)-[:DROPPED]->(m)
    `,
    { name: "Hildana", title: "Code Geass"}
)

let watching = await driver.executeQuery(`
    MATCH (u:User {name: $name})
    MATCH (m:Media {title: $title})
    CREATE (u)-[:WATCHING]->(m)
    `,
    { name: "Hildana", title: "Sparkles of tomorrow" }
)

let toWatch = await driver.executeQuery(`
    MATCH (u:User {name: $name})
    MATCH (m:Media {title: $title})
    CREATE (u)-[:TO_WATCH {priority: $priority}]->(m)
    `,
    { name: "Hildana", title: "To Your Eternity", priority: 7 }
)
