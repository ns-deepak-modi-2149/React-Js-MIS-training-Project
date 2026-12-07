import PropTypes from 'prop-types';
import checkProps from '../../utils/checkProps';
import './ChildComponent.css';

/**
 * ChildComponent — receives data from its parent through props.
 *
 * Props are read-only: the child only displays `message`, it never changes it.
 * Optional `sender` and `priority` props show PropTypes beyond a single string.
 */
function ChildComponent(props) {
  checkProps(ChildComponent, props);
  const { message, sender = 'ParentComponent', priority = 'normal' } = props;

  return (
    <div className={`child child--${priority}`}>
      <p className="child__meta">
        <span className="tag">ChildComponent</span> received from <code>{sender}</code>
      </p>
      <p className="child__message" data-testid="child-message">
        {message}
      </p>
    </div>
  );
}

ChildComponent.propTypes = {
  /** The text to display — required and must be a string. */
  message: PropTypes.string.isRequired,
  /** Name of the component that sent the message. */
  sender: PropTypes.string,
  /** Visual emphasis of the message. */
  priority: PropTypes.oneOf(['normal', 'high']),
};

export default ChildComponent;
