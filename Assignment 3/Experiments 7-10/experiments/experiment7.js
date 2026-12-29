const { connectToDatabase, ensureStudentsCollection, DATABASE_NAME, COLLECTION_NAME } = require('../config/db');

async function main() {
  let client;
  try {
    const connection = await connectToDatabase();
    client = connection.client;
    const created = await ensureStudentsCollection(connection.db);
    console.log('MongoDB connection successful.');
    console.log(`Database: ${DATABASE_NAME}`);
    console.log(`Collection: ${COLLECTION_NAME} (${created ? 'created' : 'already exists'})`);
  } catch (error) {
    console.error('Setup failed:', error.message);
    process.exitCode = 1;
  } finally {
    if (client) await client.close();
  }
}

if (require.main === module) main();
