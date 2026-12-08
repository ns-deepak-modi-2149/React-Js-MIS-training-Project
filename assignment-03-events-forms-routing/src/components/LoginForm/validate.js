/**
 * Pure validation function — easy to unit-test and reuse.
 * Returns an object with an error message per invalid field ({} when valid).
 */
export default function validateLogin({ username, password }) {
  const errors = {};
  const name = username.trim();

  if (!name) {
    errors.username = 'Username is required.';
  } else if (name.length < 3) {
    errors.username = 'Username must be at least 3 characters.';
  } else if (!/^[a-zA-Z0-9._]+$/.test(name)) {
    errors.username = 'Use only letters, numbers, dots and underscores.';
  }

  if (!password) {
    errors.password = 'Password is required.';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return errors;
}
