import React from 'react';
import { Outlet } from 'react-router-dom'; // Import Outlet
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        {/* <Outlet> is the placeholder where your pages will be rendered */}
        <Outlet /> 
      </main>
      <Footer />
    </>
  );
}

export default App;