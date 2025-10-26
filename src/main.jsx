import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import App from './App.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Projects from './pages/Projects.jsx';
import Contact from './pages/Contact.jsx';

import './index.css'; // Your global styles

// 1. Define your routes
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />, // The main layout
    children: [
      {
        index: true, // This is the default page (like index.html)
        element: <Home />,
      },
      {
        path: 'about', // Renders at /about
        element: <About />,
      },
      {
        path: 'projects', // Renders at /projects
        element: <Projects />,
      },
      {
        path: 'contact', // Renders at /contact
        element: <Contact />,
      },
    ],
  },
]);

// 2. Render the app with the router
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);