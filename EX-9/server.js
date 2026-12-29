const { connectToDatabase, ensureStudentsCollection } = require('./config/db');
const { createApp } = require('./app');

async function main() {
  let client;
  try {
    const connection = await connectToDatabase();
    client = connection.client;
    await ensureStudentsCollection(connection.db);
    const port = Number(process.env.PORT || 3000);
    const server = createApp(connection.students).listen(port, () => {
      console.log(`Student API running at http://localhost:${server.address().port}`);
    });
    server.on('error', async error => {
      console.error('Server failed:', error.message);
      await client.close();
      process.exitCode = 1;
    });
    for (const signal of ['SIGINT', 'SIGTERM']) {
      process.once(signal, () => {
        server.close(async () => { await client.close(); });
      });
    }
  } catch (error) {
    console.error('Startup failed:', error.message);
    if (client) await client.close();
    process.exitCode = 1;
  }
}

if (require.main === module) main();
