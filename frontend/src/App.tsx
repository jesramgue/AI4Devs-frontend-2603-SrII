import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AddCandidate from './components/AddCandidateForm';
import PositionPipeline from './components/PositionPipeline';
import Positions from './components/Positions';
import RecruiterDashboard from './components/RecruiterDashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RecruiterDashboard />} />
        <Route path="/add-candidate" element={<AddCandidate />} />
        <Route path="/positions" element={<Positions />} />
        <Route path="/positions/:positionId" element={<PositionPipeline />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
