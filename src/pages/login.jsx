import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = ({ setAuth }) => {
  const [password, setPassword] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const navigate = useNavigate();

  const API_BASE_URL = 'https://apricity-backend-1.onrender.com';

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setIsLoggingIn(true);

    try {
      const res = await axios.post(`${API_BASE_URL}/api/admin/login`, 
        { password }, 
        { withCredentials: true } 
      );

      if (res.status === 200) {
        // 1. Update Global State
        setAuth({ role: 'admin', loggedIn: true });
        
        // 2. Set LocalStorage for UI Visibility (VaultCard uses this)
        localStorage.setItem('isAdmin', 'true');
        
        navigate('/admin');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Incorrect Admin Password');
      localStorage.setItem('isAdmin', 'false');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleGuestLogin = () => {
    // 1. Update Global State
    setAuth({ role: 'guest', loggedIn: true });
    
    // 2. Explicitly set isAdmin to false so delete buttons hide
    localStorage.setItem('isAdmin', 'false');
    
    navigate('/collections');
  };

  return (
    <div style={styles.loginWrapper}>
      <div style={styles.loginBox}>
        <h2 style={{ fontFamily: 'Cinzel', color: '#c5a059', marginBottom: '2rem', letterSpacing: '4px' }}>
          ENTRY PORTAL
        </h2>
        
        <button 
          className="btn primary" 
          onClick={handleGuestLogin} 
          style={styles.guestBtn}
        >
          Enter as Guest
        </button>

        <div style={styles.divider}>
          <span style={styles.dividerText}>OR</span>
        </div>

        <form onSubmit={handleAdminLogin} style={{ marginTop: '1.5rem' }}>
          <p style={{ fontSize: '0.7rem', color: '#c5a059', letterSpacing: '2px', marginBottom: '15px' }}>
            ADMIN ACCESS
          </p>
          <input 
            type="password" 
            placeholder="Vault Key" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />
          <button 
            type="submit" 
            disabled={isLoggingIn}
            style={{
              ...styles.adminBtn,
              opacity: isLoggingIn ? 0.5 : 1,
              cursor: isLoggingIn ? 'not-allowed' : 'pointer'
            }}
          >
            {isLoggingIn ? 'Verifying...' : 'Login as Admin'}
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  loginWrapper: { 
    height: '100vh', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center',
    background: 'radial-gradient(circle at 50% 50%, #250505 0%, #0f0202 100%)',
  },
  loginBox: { 
    background: 'rgba(255,255,255,0.03)', 
    padding: '3.5rem', 
    borderRadius: '12px', 
    textAlign: 'center', 
    border: '1px solid rgba(197, 160, 89, 0.2)',
    backdropFilter: 'blur(15px)', 
    width: '100%',
    maxWidth: '420px',
    boxShadow: '0 25px 50px rgba(0,0,0,0.5)'
  },
  guestBtn: {
    width: '100%', 
    marginBottom: '1.5rem',
    padding: '14px',
    background: 'linear-gradient(to right, #c5a059, #f9e498)',
    border: 'none',
    borderRadius: '4px',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    cursor: 'pointer',
    color: '#000'
  },
  divider: { 
    borderBottom: '1px solid rgba(197, 160, 89, 0.2)', 
    lineHeight: '0.1em', 
    margin: '20px 0 30px',
    textAlign: 'center'
  },
  dividerText: {
    background: '#1a0404', 
    padding: '0 15px',
    color: 'rgba(197, 160, 89, 0.5)',
    fontSize: '0.8rem'
  },
  input: { 
    width: '100%', 
    padding: '14px', 
    background: 'rgba(0,0,0,0.5)', 
    border: '1px solid rgba(197, 160, 89, 0.2)', 
    color: '#fff', 
    marginBottom: '1.2rem', 
    borderRadius: '6px',
    outline: 'none',
    boxSizing: 'border-box'
  },
  adminBtn: { 
    background: 'transparent', 
    color: '#c5a059', 
    border: '1px solid #c5a059', 
    padding: '12px 20px', 
    cursor: 'pointer', 
    width: '100%',
    borderRadius: '6px',
    textTransform: 'uppercase',
    letterSpacing: '1px'
  }
};

export default Login;