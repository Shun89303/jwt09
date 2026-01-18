let db;

export function setDB(database) {
    db = database;
}

export async function createUser({ username, password }) {
    return await db.collection('users').insertOne({ username, password });
}

export async function findUser({ username }) {
    return await db.collection('users').findOne({ username });
}