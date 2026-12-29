// Accept only the fields used by this practical.
function validateStudent(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Send a JSON student object.' };
  }
  const { name, age, course, email } = body;
  if (typeof name !== 'string' || !name.trim() ||
      typeof course !== 'string' || !course.trim() ||
      typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      !Number.isInteger(age) || age < 1 || age > 120) {
    return { error: 'Provide name, course, a valid email and an integer age from 1 to 120.' };
  }
  return { student: { name: name.trim(), age, course: course.trim(), email: email.trim() } };
}

module.exports = { validateStudent };
