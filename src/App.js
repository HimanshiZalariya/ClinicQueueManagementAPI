// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;


import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Admin from "./pages/AdminDashboard";
import Patient from "./pages/PatientDashboard";
import Doctor from "./pages/DoctorDashboard";
import Reception from "./pages/ReceptionDashboard";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/admin" element={
          <ProtectedRoute role="Admin">
            <Admin />
          </ProtectedRoute>
        } />

        <Route path="/patient" element={
          <ProtectedRoute role="Patient">
            <Patient />
          </ProtectedRoute>
        } />

        <Route path="/doctor" element={
          <ProtectedRoute role="Doctor">
            <Doctor />
          </ProtectedRoute>
        } />

        <Route path="/reception" element={
          <ProtectedRoute role="Receptionist">
            <Reception />
          </ProtectedRoute>
        } />

      </Routes>
    </BrowserRouter>
  );
}

export default App;