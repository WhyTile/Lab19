import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';

import AboutMe from './pages/AboutMe';
import MyCity from './pages/MyCity';
import MyFuture from './pages/MyFuture';

import './index.css';

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        {/* Навігація зверху */}
        <Header />

        <main className="content">
          <Routes>
            {/* Головна сторінка за замовчуванням веде на "Про мене" */}
            <Route path="/" element={<AboutMe />} />
            
            {/* Шляхи згідно з техзавданням Лабораторної №19 */}
            <Route path="/about" element={<AboutMe />} />
            <Route path="/my-city" element={<MyCity />} />
            <Route path="/my-future" element={<MyFuture />} />
          </Routes>
        </main>

        {/* Контакти та копірайт знизу */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;