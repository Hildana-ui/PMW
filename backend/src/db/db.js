import driver from "./connection.js";

let user = await driver.executeQuery(`
        CREATE (u:User {name: $name})
        `,
        { name: "Hildana"}
)

let movie = await driver.executeQuery(`
        CREATE (m:Media:Movie {title: $title, type: $type, genre: $genre, duration: duration($duration), year: $year, image:$image, description: $description, tone: $tone})
    `,
    { title: "Your Name", type: "Anime", genre: ['Romanc', 'Adventure', 'Time-Travel'],  duration: { hours: 1, minutes: 30}, year: 2021, image: "url",description: "a boy and a girl switch bodies through time.", tone: ['happy', 'adventurous']}
)

let series = await driver.executeQuery(`
        CREATE (s:Media:Series {title: $title, type: $type, genre: $genre, ssn: $ssn, no_of_ep: $no_of_ep, year: $year, image:$image, description: $description, tone: $tone})
    `,
    { title: "Sparkles of Tomorrow", type: "Anime", genre: ['Romanc', 'Adventure'], ssn: [1], no_of_ep: [12], year: 2026, image: "url",description: "a young man in the early 1900's striving to create electricity.", tone: ['happy', 'adventurous']}
)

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
