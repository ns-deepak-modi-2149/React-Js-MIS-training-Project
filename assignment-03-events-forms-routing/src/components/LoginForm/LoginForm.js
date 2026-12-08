import { useRef, useState } from 'react';
import validateLogin from './validate';
import './LoginForm.css';

const INITIAL_VALUES = { username: '', password: '', remember: false };

/**
 * LoginForm — Part 2, Task 4. A fully CONTROLLED form.
 *
 * Every input's value comes from React state and every keystroke goes through
 * an onChange handler, so React state is the single source of truth:
 *
 *     <input value={values.username} onChange={handleChange} />
 *
 * Features: one generic change handler for all fields, validation on blur and
 * on submit, focus moved to the first invalid field, show/hide password,
 * "remember me" checkbox, disabled submit + loading text while submitting,
 * and server error display.
 *
 * The form does not know HOW login works — it calls the `onSubmit` prop
 * (an async function) and shows any error it throws. This keeps the form
 * reusable and easy to test.
 *
 * @param {object}   props
 * @param {(values: {username: string, password: string, remember: boolean}) => Promise<any>} props.onSubmit
 */
function LoginForm({ onSubmit }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const usernameRef = useRef(null);
  const passwordRef = useRef(null);

  // Derived on every render — no need to store errors in separate state.
  const errors = validateLogin(values);
  const showError = (field) => touched[field] && errors[field];

  // One handler for every input: uses the input's `name` to update the right key.
  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (submitError) setSubmitError('');
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault(); // stop the browser's full-page form submission

    setTouched({ username: true, password: true });
    if (errors.username) return usernameRef.current.focus();
    if (errors.password) return passwordRef.current.focus();

    setIsSubmitting(true);
    setSubmitError('');
    try {
      await onSubmit({ ...values, username: values.username.trim() });
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong. Please try again.');
      setIsSubmitting(false);
    }
    // On success the parent navigates away, so we don't reset state here.
  };

  return (
    <form className="login-form" onSubmit={handleSubmit} noValidate aria-label="Login form">
      {submitError && (
        <div className="login-form__alert" role="alert">
          {submitError}
        </div>
      )}

      <div className="login-form__field">
        <label htmlFor="username">Username</label>
        <input
          ref={usernameRef}
          id="username"
          name="username"
          type="text"
          autoComplete="username"
          className="field__input"
          value={values.username}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(showError('username'))}
          aria-describedby={showError('username') ? 'username-error' : undefined}
          disabled={isSubmitting}
        />
        {showError('username') && (
          <p id="username-error" className="login-form__error">
            {errors.username}
          </p>
        )}
      </div>

      <div className="login-form__field">
        <label htmlFor="password">Password</label>
        <div className="login-form__password">
          <input
            ref={passwordRef}
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            className="field__input"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(showError('password'))}
            aria-describedby={showError('password') ? 'password-error' : undefined}
            disabled={isSubmitting}
          />
          <button
            type="button"
            className="login-form__toggle"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>
        {showError('password') && (
          <p id="password-error" className="login-form__error">
            {errors.password}
          </p>
        )}
      </div>

      <label className="login-form__remember">
        <input
          type="checkbox"
          name="remember"
          checked={values.remember}
          onChange={handleChange}
          disabled={isSubmitting}
        />
        Remember me
      </label>

      <button type="submit" className="btn btn--primary login-form__submit" disabled={isSubmitting}>
        {isSubmitting ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  );
}

export default LoginForm;
