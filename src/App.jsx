import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddJob from "./pages/AddJob";
import EditJob from "./pages/EditJob";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />

      <Route
        path="/add-job"
        element={
          <PrivateRoute>
            <AddJob />
          </PrivateRoute>
        }
      />

      <Route
        path="/edit-job/:id"
        element={
          <PrivateRoute>
            <EditJob />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;