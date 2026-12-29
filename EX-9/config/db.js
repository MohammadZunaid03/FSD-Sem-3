const { MongoClient } = require('mongodb');
require('dotenv').config({ quiet: true });

const DATABASE_NAME = 'studentDB';
const COLLECTION_NAME = 'students';

// Each caller owns its client and must close it when finished.
async function connectToDatabase(uri = process.env.MONGODB_URI) {
  if (!uri) {
    throw new Error('Set MONGODB_URI in .env or the environment.');
  }
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 10000 });
  try {
    await client.connect();
    const db = client.db(DATABASE_NAME);
    await db.command({ ping: 1 });
    return { client, db, students: db.collection(COLLECTION_NAME) };
  } catch (error) {
    await client.close();
    throw error;
  }
}

// MongoDB creates databases on first use. Explicitly create the collection.
async function ensureStudentsCollection(db) {
  try {
    await db.createCollection(COLLECTION_NAME);
    return true;
  } catch (error) {
    if (error.code === 48) return false; // NamespaceExists
    throw error;
  }
}

module.exports = { connectToDatabase, ensureStudentsCollection, DATABASE_NAME, COLLECTION_NAME };
