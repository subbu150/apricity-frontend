import React, { useState, useRef } from 'react';
import axios from "axios";

// UPDATE: Added your Render production URL here
const API_BASE_URL = "https://apricity-backend-1.onrender.com";

const Admin = () => {
  const [santaName, setSantaName] = useState('');
  const [collegeName, setCollegeName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [instagramId, setInstagramId] = useState('');
  
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a portrait image");

    setIsUploading(true);
    const formData = new FormData();
    formData.append('santaName', santaName);
    formData.append('collegeName', collegeName);
    formData.append('phone_number', phoneNumber); 
    formData.append('instagram_id', instagramId);
    formData.append('santaPic', file); 

    try {
      // Logic: Sending request to the updated Render URL
      const response = await axios.post(`${API_BASE_URL}/api/santas/register`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        withCredentials: true 
      });
      
      if (response.status === 200 || response.status === 201) {
        alert("Contestant Registered Successfully!");
        // Reset form
        setSantaName('');
        setCollegeName('');
        setPhoneNumber('');
        setInstagramId('');
        setFile(null);
        setPreview(null);
      }
    } catch (err) {
      console.error("Upload Error:", err);
      // Helpful error message for deployment
      alert(err.response?.data?.message || "Failed to register contestant. Check if backend is active.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.contentWrapper}>
        <header style={styles.header}>
          <h1 style={styles.title}>Registry Portal</h1>
          <p style={styles.subtitle}>Secure entry for the 2025 Santa Competition archives</p>
        </header>
        
        <div style={styles.uploadBox} className="upload-box">
          <form onSubmit={handleUpload}>
            <div style={styles.field}>
              <label style={styles.label}>Contestant Name</label>
              <input 
                type="text" 
                placeholder="Enter full name"
                value={santaName} 
                onChange={(e) => setSantaName(e.target.value)} 
                style={styles.input} 
                required 
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Institution / College</label>
              <input 
                type="text" 
                placeholder="Enter college name"
                value={collegeName} 
                onChange={(e) => setCollegeName(e.target.value)} 
                style={styles.input} 
                required 
              />
            </div>

            <div className="responsive-grid" style={styles.grid}>
              <div style={styles.field}>
                <label style={styles.label}>Phone Number</label>
                <input 
                  type="text" 
                  placeholder="e.g. +91 98765..."
                  value={phoneNumber} 
                  onChange={(e) => setPhoneNumber(e.target.value)} 
                  style={styles.input} 
                  required
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Instagram ID</label>
                <input 
                  type="text" 
                  placeholder="@username"
                  value={instagramId} 
                  onChange={(e) => setInstagramId(e.target.value)} 
                  style={styles.input} 
                />
              </div>
            </div>
            
            <div style={styles.field}>
              <label style={styles.label}>Official Portrait</label>
              <div 
                style={styles.fileDropZone} 
                onClick={() => fileInputRef.current.click()}
              >
                {preview ? (
                  <div style={styles.previewContainer}>
                    <img src={preview} alt="Preview" style={styles.previewImg} />
                    <span style={styles.changeText}>Change Image</span>
                  </div>
                ) : (
                  <div style={styles.dropZonePrompt}>
                    <p style={styles.dropText}>Click to Upload Portrait</p>
                    <span style={styles.supportText}>JPG, PNG up to 5MB</span>
                  </div>
                )}
                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={handleFileChange} 
                  style={{ display: 'none' }} 
                  accept="image/*"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isUploading}
              style={{
                ...styles.submitBtn,
                background: isUploading ? '#444' : 'linear-gradient(to right, #c5a059, #f9e498)',
                cursor: isUploading ? 'not-allowed' : 'pointer',
              }}
            >
              {isUploading ? 'Sending to Render...' : 'Deploy to Vault'}
            </button>
          </form>
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .responsive-grid {
            grid-template-columns: 1fr !important;
            gap: 0 !important;
          }
          .upload-box {
            padding: 1.5rem !important;
          }
        }
      `}</style>
    </div>
  );
};

const styles = {
  container: {
    padding: '120px 15px 60px 15px',
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    background: 'radial-gradient(circle at 50% 10%, #250505 0%, #0f0202 100%)',
    boxSizing: 'border-box'
  },
  contentWrapper: {
    width: '100%',
    maxWidth: '600px',
  },
  header: {
    textAlign: 'center',
    marginBottom: '2rem'
  },
  title: {
    fontFamily: 'Cinzel, serif',
    color: '#c5a059',
    fontSize: 'clamp(1.8rem, 5vw, 2.8rem)',
    margin: '0 0 10px 0',
    letterSpacing: '4px',
    textTransform: 'uppercase'
  },
  subtitle: {
    color: 'rgba(197, 160, 89, 0.6)',
    fontSize: '0.85rem',
    letterSpacing: '1px'
  },
  uploadBox: {
    background: 'rgba(255, 255, 255, 0.03)',
    padding: '3rem',
    border: '1px solid rgba(197, 160, 89, 0.15)',
    borderRadius: '12px',
    backdropFilter: 'blur(20px)',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px'
  },
  field: {
    marginBottom: '1.2rem',
    textAlign: 'left'
  },
  label: {
    display: 'block',
    color: '#c5a059',
    fontSize: '0.7rem',
    textTransform: 'uppercase',
    letterSpacing: '1.5px',
    marginBottom: '6px',
    fontWeight: 'bold'
  },
  input: {
    width: '100%',
    padding: '12px',
    background: 'rgba(0,0,0,0.4)',
    border: '1px solid rgba(197, 160, 89, 0.2)',
    color: '#fff',
    borderRadius: '6px',
    boxSizing: 'border-box'
  },
  fileDropZone: {
    width: '100%',
    minHeight: '120px',
    border: '2px dashed rgba(197, 160, 89, 0.3)',
    background: 'rgba(0,0,0,0.3)',
    borderRadius: '8px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    padding: '15px'
  },
  previewImg: {
    width: '100px',
    height: '100px',
    objectFit: 'cover',
    borderRadius: '6px',
    border: '1px solid #c5a059'
  },
  changeText: { color: '#c5a059', fontSize: '0.7rem', marginTop: '5px' },
  dropText: { color: '#fff', fontSize: '0.9rem' },
  supportText: { color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem' },
  submitBtn: {
    width: '100%',
    padding: '16px',
    fontSize: '0.9rem',
    fontWeight: 'bold',
    color: '#000',
    border: 'none',
    borderRadius: '6px',
    textTransform: 'uppercase'
  }
};

export default Admin;