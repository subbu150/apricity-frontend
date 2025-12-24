import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import VaultCard from '../components/VaultCard';

const Vault = ({ isAdmin }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [vaultData, setVaultData] = useState([]);
  const [loading, setLoading] = useState(true);

  const location = useLocation();
  const navigate = useNavigate();

  const API_BASE_URL = 'https://apricity-backend-1.onrender.com';

  const queryParams = new URLSearchParams(location.search);
  const viewId = queryParams.get("view");

  const fetchSantas = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/santas/all`);
      const transformedData = res.data.map(santa => ({
        ...santa,
        santaPic: santa.santaPic.startsWith('http')
          ? santa.santaPic
          : `${API_BASE_URL}/${santa.santaPic.replace(/\\/g, '/')}`
      }));
      setVaultData(transformedData);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching santas", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSantas();
  }, []);

  const handleDelete = async (id) => {
    if (!isAdmin) return;
    if (window.confirm("Are you sure you want to remove this contestant?")) {
      try {
        await axios.delete(`${API_BASE_URL}/api/santas/${id}`, {
          withCredentials: true
        });
        fetchSantas();
      } catch {
        alert("Failed to delete contestant");
      }
    }
  };

  const filteredData = vaultData.filter((santa) => {
    if (viewId) return santa._id === viewId;

    return (
      santa.santaName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      santa.collegeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (santa.instagram_id &&
        santa.instagram_id.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  });

  const clearView = () => navigate('/collections');

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.topLight}></div>

      <header style={styles.header}>
        

        <h1 style={styles.mainTitle}>
          {viewId ? "Special Delivery" : "The Vault"}
        </h1>

        <div style={styles.subtitleContainer}>
          <div style={styles.line}></div>
          <p style={styles.subtitle}>Apricity Santa 2k25</p>
          <div style={styles.line}></div>
        </div>

        {/* 🔍 ENHANCED SEARCH BOX */}
        {!viewId ? (
          <div style={styles.searchWrapper}>
            <div
              style={{
                ...styles.searchBox,
                boxShadow: searchTerm
                  ? '0 0 20px rgba(197,160,89,0.35)'
                  : 'none',
                borderColor: searchTerm
                  ? '#c5a059'
                  : 'rgba(197,160,89,0.35)'
              }}
            >
              <i className="fas fa-search" style={styles.searchIcon}></i>

              <input
                type="text"
                placeholder="Search by name, college or Instagram ID…"
                style={styles.searchInput}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  style={styles.clearBtn}
                  title="Clear search"
                >
                  ✕
                </button>
              )}
            </div>

            {searchTerm && (
              <p style={styles.resultsText}>
                ✨ {filteredData.length} result(s) found
              </p>
            )}
          </div>
        ) : (
          <button onClick={clearView} style={styles.showAllBtn}>
            <i className="fas fa-th-large"></i> VIEW FULL VAULT
          </button>
        )}
      </header>

      {/* GRID */}
      <div style={viewId ? styles.singleCardGrid : styles.grid}>
        {loading ? (
          <div style={styles.noResults}>Retrieving Royal Archives...</div>
        ) : filteredData.length > 0 ? (
          filteredData.map((santa) => (
            <div key={santa._id} style={styles.cardWrapper}>
              <VaultCard
                id={santa._id}
                santaName={santa.santaName}
                santaPic={santa.santaPic}
                collegeName={santa.collegeName}
                phoneNumber={santa.phone_number}
                instagramId={santa.instagram_id}
                overlayImg={santa.overlayImg}
                isAdmin={isAdmin}
                onDelete={handleDelete}
              />
            </div>
          ))
        ) : (
          <div style={styles.noResults}>
            <p>No Santas found</p>
          </div>
        )}
      </div>

      <footer style={styles.footer}>
        <p>© 2025 Apricity Santa • StudentMitra</p>
      </footer>
    </div>
  );
};

const styles = {
  pageWrapper: {
    background: 'radial-gradient(circle at 50% 0%, #2a0505 0%, #0f0202 100%)',
    minHeight: '100vh',
    paddingTop: '120px',
    paddingBottom: '60px',
    position: 'relative',
    overflowX: 'hidden'
  },

  topLight: {
    position: 'absolute',
    top: 0,
    left: '50%',
    transform: 'translateX(-50%)',
    width: '100%',
    height: '400px',
    background: 'radial-gradient(circle, rgba(197,160,89,0.08) 0%, transparent 70%)'
  },

  header: { textAlign: 'center', marginBottom: '3rem' },

  backLink: {
    color: '#c5a059',
    textDecoration: 'none',
    fontSize: '0.7rem',
    letterSpacing: '3px'
  },

  mainTitle: {
    fontFamily: '"Cinzel", serif',
    fontSize: '3rem',
    background: 'linear-gradient(#f9e498, #c5a059)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },

  subtitleContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '15px'
  },

  subtitle: {
    color: '#c5a059',
    fontSize: '0.7rem',
    letterSpacing: '4px'
  },

  line: {
    width: '30px',
    height: '1px',
    background: '#c5a059'
  },

  /* 🔍 SEARCH STYLES */
  searchWrapper: {
    maxWidth: '520px',
    margin: '0 auto',
    width: '92%'
  },

  searchBox: {
    display: 'flex',
    alignItems: 'center',
    background: 'rgba(0,0,0,0.45)',
    border: '1px solid rgba(197,160,89,0.35)',
    borderRadius: '30px',
    padding: '14px 18px',
    backdropFilter: 'blur(10px)',
    transition: 'all 0.35s ease'
  },

  searchIcon: {
    color: '#c5a059',
    marginRight: '12px',
    opacity: 0.7
  },

  searchInput: {
    flex: 1,
    background: 'transparent',
    border: 'none',
    outline: 'none',
    color: '#fff',
    fontSize: '0.9rem',
    letterSpacing: '1px',
    caretColor: '#c5a059'
  },

  clearBtn: {
    background: 'transparent',
    border: 'none',
    color: '#c5a059',
    cursor: 'pointer',
    fontSize: '0.9rem',
    opacity: 0.7
  },

  resultsText: {
    marginTop: '12px',
    fontSize: '0.65rem',
    color: '#c5a059',
    letterSpacing: '2px',
    textTransform: 'uppercase'
  },

  /* GRID SPACING */
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    columnGap: '40px',
    rowGap: '70px',
    padding: '40px 60px',
    maxWidth: '1400px',
    margin: '0 auto'
  },

  cardWrapper: {
    display: 'flex',
    justifyContent: 'center'
  },

  singleCardGrid: {
    display: 'flex',
    justifyContent: 'center',
    padding: '80px 20px'
  },

  noResults: {
    textAlign: 'center',
    color: '#c5a059',
    opacity: 0.6
  },

  footer: {
    textAlign: 'center',
    marginTop: '4rem',
    color: '#c5a059',
    fontSize: '0.65rem',
    opacity: 0.4
  }
};

export default Vault;
