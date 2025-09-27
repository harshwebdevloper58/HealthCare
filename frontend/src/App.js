import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './PAGES/Navigation';
import Home from './PAGES/Home';
import Diseases from './PAGES/Diseases';
import './App.css';
import SignIn from './PAGES/SignIn';
import SignUp from './PAGES/SignUp';
import Curesteps from './PAGES/Curesteps';

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation /> 
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signIn" element={<SignIn />} />
          <Route path="/signUp" element={<SignUp />} />
          <Route path="/about" element={<Diseases />} />
          <Route path="/cure" element={<Curesteps />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
