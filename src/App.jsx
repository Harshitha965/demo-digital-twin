import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Shell from './components/Shell';
import FrontDesk from './pages/FrontDesk';
import Nurse from './pages/Nurse';
import Doctor from './pages/Doctor';
import PatientSummaries from './pages/PatientSummaries';

import Login from './pages/Login';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route element={<Shell />}>
          <Route path="frontdesk" element={<FrontDesk />} />
          <Route path="nurse" element={<Nurse />} />
          <Route path="doctor" element={<Doctor />} />
          <Route path="summaries" element={<PatientSummaries />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
