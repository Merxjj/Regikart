import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import GSTService from './pages/GSTService';
import Login from './pages/Login';
import Chatbot from './components/Chatbot';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />;
      case 'gst':
        return <GSTService />;
      case 'login':
        return <Login setCurrentPage={setCurrentPage} />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  const isLoginPage = currentPage === 'login';

  return (
    <div className="flex flex-col min-h-screen bg-page-bg text-primary-text font-sans selection:bg-primary-green/10 selection:text-dark-green">
      {!isLoginPage && (
        <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      )}
      
      <main className="flex-grow">
        {renderPage()}
      </main>

      {!isLoginPage && (
        <Footer setCurrentPage={setCurrentPage} />
      )}

      {/* Global Chatbot */}
      <Chatbot />
    </div>
  );
}

export default App;
