import React from 'react';
import SmnewLogo from '../assets/SmnewLogo.png';

const LoadingScreen = () => {
  return (
    <div className="loader-wrapper">
      <div className="logo-container">
        {/* Decorative background glow behind the logo */}
        <div className="aura"></div>
        
        <img src={SmnewLogo} alt="Loading..." className="loading-logo" />
        
        {/* Shimmer overlay effect */}
        <div className="shimmer-sweep"></div>
      </div>
      
      <div className="loading-text-container">
        <p className="loading-text">Unlocking the Vault</p>
        <div className="progress-bar">
          <div className="progress-fill"></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;