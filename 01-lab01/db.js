// to create a function in a module that allows us to connect to MongoDB, and the conection string will be provided securely via environment files.

const { MongoClient, ServerApiVersion } = require('mongodb');

let client = null;

// argument 1: connection string
// argument 2: database name
async function connect(uri, dbname) {
    if (client) {
        return client.db(dbname);
    }

    client = new MongoClient(uri, {
        serverApi: {
            version: ServerApiVersion.v1
        }
    });

    // attempt to connect to mongo
    await client.connect();
    console.log("Connected to mongo");

    // return a database object
    // eqv. to in Mongo Compass: use dbname;
    return client.db(dbname);
}

// share the connect function with the other JavaScript files
module.exports = { connect };
