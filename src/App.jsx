import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Inputs from './Inputs.jsx';
import Display from './Display.jsx';

function App() {
  return (
    <Router>
      <div>
        <Routes>
          <Route path="/" element={<Inputs />} />
          <Route path="/display" element={<Display />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;


