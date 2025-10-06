import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ClubForm from './components/ClubForm';
import ClubList from './components/ClubList';
// import Footer from './components/Footer';  ← REMOVE THIS LINE
import * as api from './services/api';
import './styles/App.css';

function App() {
  const [clubs, setClubs] = useState([]);
  const [error, setError] = useState('');
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchClubs = async () => {
    setLoading(true);
    try {
      const data = await api.getAllClubs();
      setClubs(data || []);
      setError('');
    } catch (err) {
      setError('Failed to fetch clubs. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClubs();
  }, []);

  const handleEdit = (id) => {
    setEditId(id);
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditId(null);
  };

  return (
    <div className="app-root">
      <Header />
      
      <main className="container">
        {/* Hero Section */}
        <div className="hero-section">
          <div className="hero-content">
            <img 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&h=400&fit=crop&q=80" 
              alt="Campus Life" 
              className="hero-image"
            />
            <div className="hero-overlay">
              <h2>Welcome to Campus Club Management</h2>
              <p>Discover, Join, and Lead Student Organizations</p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-icon">🎓</div>
            <div className="stat-content">
              <h3>{clubs.length}</h3>
              <p>Active Clubs</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <h3>{clubs.reduce((sum, club) => sum + (club.memberCount || 0), 0)}</h3>
              <p>Total Members</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-content">
              <h3>{clubs.filter(c => c.status === 'Active').length}</h3>
              <p>Active Now</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🏆</div>
            <div className="stat-content">
              <h3>8</h3>
              <p>Categories</p>
            </div>
          </div>
        </div>

        {error && (
          <div className="error">
            <span className="error-icon">⚠️</span>
            {error}
          </div>
        )}

        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading clubs...</p>
          </div>
        ) : (
          <>
            <ClubList clubs={clubs} onChange={fetchClubs} onEdit={handleEdit} />
            <ClubForm 
              onAdd={fetchClubs} 
              setError={setError} 
              editId={editId}
              onCancel={handleCancelEdit}
            />
          </>
        )}
      </main>

      {/* <Footer /> ← REMOVE THIS LINE */}
    </div>
  );
}

export default App;