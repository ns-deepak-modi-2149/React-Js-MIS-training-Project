// jest-dom adds custom matchers like toBeInTheDocument().
import '@testing-library/jest-dom';
import { TextEncoder, TextDecoder } from 'util';

// React Router v7 uses TextEncoder, which CRA's jsdom (Jest 27) environment lacks.
Object.assign(global, { TextEncoder, TextDecoder });

// jsdom does not implement scrolling; the Layout scrolls to top on route change.
window.scrollTo = jest.fn();
