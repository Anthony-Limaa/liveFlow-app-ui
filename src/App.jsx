import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import './App.css';
import { useDispatch } from 'react-redux';
import { logout } from './redux/authSlice';

function App() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <Router>
      <div className={`App ${user ? 'App-dashboard' : ''}`}>
        {user && (
          <header className="App-header">
            <div className="logo-container">
              <img src="/logo.png" alt="LiveFlow Logo" className="header-logo" />
              <h1>LiveFlow</h1>
            </div>
            <div className="user-info">
              <span>Hola, {user.name}</span>
              <button onClick={handleLogout}>
                Cerrar Sesión
              </button>
            </div>
          </header>
        )}
        <main>
          <Routes>
            <Route path="/login" element={!user ? <LoginPage /> : <Navigate to="/" />} />
            <Route path="/register" element={!user ? <RegisterPage /> : <Navigate to="/" />} />
            <Route path="/" element={user ? <DashboardPage /> : <Navigate to="/login" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
