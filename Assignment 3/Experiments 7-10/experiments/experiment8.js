const { connectToDatabase, ensureStudentsCollection } = require('../config/db');

// The marker limits reruns to this practical's sample records.
const sampleSet = 'fsd-sem3-experiment-8';
const samples = [
  { name: 'Aisha Khan', age: 21, course: 'FSD', email: 'aisha.exp8@example.com' },
  { name: 'Rahul Sharma', age: 19, course: 'FSD', email: 'rahul.exp8@example.com' },
  { name: 'Meera Patel', age: 23, course: 'Data Science', email: 'meera.exp8@example.com' },
  { name: 'Arjun Singh', age: 20, course: 'FSD', email: 'arjun.exp8@example.com' },
  { name: 'Sara Ali', age: 22, course: 'Cloud Computing', email: 'sara.exp8@example.com' }
].map(student => ({ ...student, sampleSet }));

async function runCrud(students) {
  // Insert only missing samples. A fresh collection receives exactly five.
  const missing = [];
  for (const student of samples) {
    if (!await students.findOne({ sampleSet, email: student.email })) missing.push(student);
  }
  const inserted = missing.length ? await students.insertMany(missing) : null;
  console.log('Inserted count:', inserted?.insertedCount ?? 0);
  console.log('Inserted IDs:', inserted?.insertedIds ?? {});

  // Query all students in the collection whose age is greater than 20.
  const older = await students.find({ age: { $gt: 20 } }).toArray();
  console.log('Students older than 20:', older);

  const update = await students.updateOne(
    { sampleSet, email: 'rahul.exp8@example.com' },
    { $set: { age: 22 } }
  );
  console.log('Update matched:', update.matchedCount, 'modified:', update.modifiedCount);
  console.log('Updated student:', await students.findOne({ sampleSet, email: 'rahul.exp8@example.com' }));

  const deleted = await students.deleteOne({ sampleSet, email: 'sara.exp8@example.com' });
  console.log('Deleted count:', deleted.deletedCount);
  return { insertedCount: inserted?.insertedCount ?? 0, older, update, deleted };
}

async function main() {
  let client;
  try {
    const connection = await connectToDatabase();
    client = connection.client;
    await ensureStudentsCollection(connection.db);
    await runCrud(connection.students);
  } catch (error) {
    console.error('CRUD failed:', error.message);
    process.exitCode = 1;
  } finally {
    if (client) await client.close();
  }
}

if (require.main === module) main();
module.exports = { runCrud, sampleSet };
