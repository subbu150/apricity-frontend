import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import Vault from './pages/Vault';
import LoadingScreen from './components/LoadingScreen';
import Snowfall from './components/Snowfall';
import Login from './pages/Login';
// import Login from './pages/Login';
import Admin from './pages/Admin';
import './App.css';
import SmnewLogo from './assets/smnewlogo.png';

// Internal component to handle the redirection logic
const RedirectHandler = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const viewId = params.get('view');

    // If a user lands on the Home page (/) with a ?view=ID, 
    // we move them to the /collections page so the Vault can show the gift.
    if (viewId && location.pathname === '/') {
      navigate(`/collections?view=${viewId}`, { replace: true });
    }
  }, [location, navigate]);

  return null; 
};

const NavLinks = ({ auth, handleLogout }) => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? "nav-link active" : "nav-link";

  return (
    <div className="nav-menu">
      <Link to="/" className={isActive("/")}>
        <i className="fas fa-home"></i> <span>Home</span>
      </Link>
      
      <Link to="/collections" className={isActive("/collections")}>
        <i className="fas fa-gift"></i> <span>Vault</span>
      </Link>

      {!auth.loggedIn ? (
        <Link to="/login" className="nav-link nav-btn-login">
          <i className="fas fa-sign-in-alt"></i> <span>Login</span>
        </Link>
      ) : (
        <>
          {auth.role === 'admin' && (
            <Link to="/admin" className={isActive("/admin")}>
              <i className="fas fa-tools"></i> <span>Admin</span>
            </Link>
          )}
          <button onClick={handleLogout} className="nav-link logout-btn">
            <i className="fas fa-power-off"></i> <span>Logout</span>
          </button>
        </>
      )}
    </div>
  );
};

function App() {
  const [loading, setLoading] = useState(true);
  const [auth, setAuth] = useState({
    role: null,
    loggedIn: false
  });

  useEffect(() => {
    const savedUser = localStorage.getItem('santaUser');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setAuth({ role: userData.role, loggedIn: true });
    }
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('santaUser');
    setAuth({ role: null, loggedIn: false });
    window.location.href = "/"; 
  };

  if (loading) return <LoadingScreen />;

  return (
    <Router>
      {/* This invisible component checks for ?view=ID and redirects */}
      <RedirectHandler />

      <div className="app-main-wrapper">
        <Snowfall />

        <header className="main-navbar">
          <nav className="nav-container">
            <Link to="/" className="nav-logo">
              <img src={SmnewLogo} alt="Apricity Logo" />
            </Link>
            <NavLinks auth={auth} handleLogout={handleLogout} />
          </nav>
        </header>

        <main className="content-area">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login setAuth={setAuth} />} />
            
            <Route
              path="/collections"
              element={
                /* NOTE: I removed the strict auth.loggedIn check here. 
                   If the user is NOT logged in, they can still view 
                   the /collections page (to see their specific gift).
                */
                <Vault isAdmin={auth.role === 'admin'} />
              }
            />

            <Route
              path="/admin"
              element={
                auth.role === 'admin'
                  ? <Admin />
                  : <Navigate to="/login" />
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;