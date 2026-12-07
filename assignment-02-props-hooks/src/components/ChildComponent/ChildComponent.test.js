import { render, screen } from '@testing-library/react';
import ChildComponent from './ChildComponent';

describe('<ChildComponent />', () => {
  let errorSpy;
  const loggedErrors = () => errorSpy.mock.calls.flat().join(' ');

  beforeEach(() => {
    errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
  });
  afterEach(() => errorSpy.mockRestore());

  it('displays the message prop', () => {
    render(<ChildComponent message="Hello from Parent!" />);
    expect(screen.getByTestId('child-message')).toHaveTextContent('Hello from Parent!');
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it('warns (PropTypes) when message is not a string', () => {
    render(<ChildComponent message={42} />);
    expect(loggedErrors()).toContain(
      'Failed prop type: Invalid prop `message` of type `number` supplied to `ChildComponent`, expected `string`'
    );
  });

  it('warns (PropTypes) when the required message is missing', () => {
    render(<ChildComponent />);
    expect(loggedErrors()).toContain('The prop `message` is marked as required in `ChildComponent`');
  });

  it('warns (PropTypes) when priority is not an allowed value', () => {
    render(<ChildComponent message="hi" priority="urgent" />);
    expect(loggedErrors()).toContain('expected one of ["normal","high"]');
  });
});
