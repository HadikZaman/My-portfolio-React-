import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
// Importing Bootstrap JS for interactive components like the Navbar toggle
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);