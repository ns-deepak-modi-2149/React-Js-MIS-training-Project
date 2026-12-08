import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import store from './app/store';
import App from './App';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <Provider store={store}>
      {/* basename keeps routes working if deployed under a sub-path */}
      <BrowserRouter basename={process.env.PUBLIC_URL || '/'}>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
