// components/PrivateRoute.jsx
import { Navigate } from 'react-router-dom';

function PrivateRoute({ children, isAuthenticated }) {
  return isAuthenticated ? children : <Navigate to="/login" />;
}

// Utilisation
<Route
  path="/dashboard"
  element={
    <PrivateRoute isAuthenticated={user}>
      <Dashboard />
    </PrivateRoute>
  }
/>