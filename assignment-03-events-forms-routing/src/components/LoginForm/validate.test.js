import validateLogin from './validate';

describe('validateLogin', () => {
  it.each([
    [{ username: '', password: '' }, { username: 'Username is required.', password: 'Password is required.' }],
    [{ username: 'ab', password: '12345' }, { username: 'Username must be at least 3 characters.', password: 'Password must be at least 6 characters.' }],
    [{ username: 'bad name!', password: 'secret1' }, { username: 'Use only letters, numbers, dots and underscores.' }],
    [{ username: '  deepak  ', password: 'react@123' }, {}],
  ])('%j → %j', (values, expected) => {
    expect(validateLogin(values)).toEqual(expected);
  });
});
