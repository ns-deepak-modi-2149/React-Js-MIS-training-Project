import PropTypes from 'prop-types';

/**
 * Runs PropTypes validation for a function component.
 *
 * Why this exists:
 * React 19 removed the built-in `propTypes` check — `Component.propTypes` is now
 * silently ignored. We still declare `propTypes` on components (they document the
 * API and are what the assignment asks for), and this helper calls the official
 * `PropTypes.checkPropTypes` so invalid props still log a console warning in
 * development. In production builds it is a no-op, so there is zero runtime cost.
 *
 * On React 18 or earlier this helper is not needed — React runs the check itself.
 *
 * @param {Function} Component  component with a static `propTypes` object
 * @param {object}   props      the props the component received
 */
// Reading another component's `propTypes` is intentional here and only happens in
// development (guarded below), so the lint rule's production concern does not apply.
/* eslint-disable react/forbid-foreign-prop-types */
export default function checkProps(Component, props) {
  if (process.env.NODE_ENV !== 'production' && Component.propTypes) {
    PropTypes.checkPropTypes(
      Component.propTypes,
      props,
      'prop',
      Component.displayName || Component.name
    );
  }
}
/* eslint-enable react/forbid-foreign-prop-types */
