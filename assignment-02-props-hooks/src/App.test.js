import { render, screen } from '@testing-library/react';
import App from './App';

describe('<App />', () => {
  beforeEach(() => {
    jest.spyOn(global, 'fetch').mockImplementation(() => new Promise(() => {}));
  });
  afterEach(() => jest.restoreAllMocks());

  it('renders every section of the assignment', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: /props & hooks/i })).toBeInTheDocument();
    [/parentcomponent → childcomponent/i, /props drilling vs context/i, /counter with usestate/i, /why hooks/i, /datafetcher with useeffect/i].forEach(
      (name) => expect(screen.getByRole('heading', { name })).toBeInTheDocument()
    );
  });
});
