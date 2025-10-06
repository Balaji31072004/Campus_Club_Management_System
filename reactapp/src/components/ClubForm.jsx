import React, { useState, useEffect, useCallback } from 'react';
import * as api from '../services/api';
import '../styles/ClubForm.css';

function ClubForm({ onAdd, setError, editId, onCancel }) {
  const [formData, setFormData] = useState({
    clubName: '',
    category: 'Academic',
    description: '',
    presidentEmail: '',
    memberCount: '',
    establishedDate: '',
    status: 'Active'
  });

  const [successMessage, setSuccessMessage] = useState('');

  const loadClubData = useCallback(async (id) => {
    try {
      const club = await api.getClubById(id);
      setFormData({
        clubName: club.clubName || '',
        category: club.category || 'Academic',
        description: club.description || '',
        presidentEmail: club.presidentEmail || '',
        memberCount: club.memberCount || '',
        establishedDate: club.establishedDate || '',
        status: club.status || 'Active'
      });
    } catch (err) {
      setError('Failed to load club data');
      console.error(err);
    }
  }, [setError]);

  const resetForm = useCallback(() => {
    setFormData({
      clubName: '',
      category: 'Academic',
      description: '',
      presidentEmail: '',
      memberCount: '',
      establishedDate: '',
      status: 'Active'
    });
  }, []);

  useEffect(() => {
    if (editId) {
      loadClubData(editId);
    } else {
      resetForm();
    }
  }, [editId, loadClubData, resetForm]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage('');

    const clubData = {
      clubName: formData.clubName,
      category: formData.category,
      description: formData.description,
      presidentEmail: formData.presidentEmail,
      memberCount: parseInt(formData.memberCount),
      establishedDate: formData.establishedDate,
      status: formData.status
    };

    try {
      if (editId) {
        await api.updateClub(editId, clubData);
        setSuccessMessage('Club updated successfully');
        if (onCancel) onCancel();
      } else {
        await api.addClub(clubData);
        setSuccessMessage('Club added successfully');
      }
      
      resetForm();
      onAdd();
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(editId ? 'Failed to update club' : 'Failed to add club');
      console.error(err);
    }
  };

  return (
    <div className="club-form-container">
      <form onSubmit={handleSubmit} className="club-form">
        <div className="form-grid">
          <input
            type="text"
            name="clubName"
            placeholder="Club name"
            value={formData.clubName}
            onChange={handleChange}
            required
            className="form-input"
          />

          <input
            type="email"
            name="presidentEmail"
            placeholder="President email"
            value={formData.presidentEmail}
            onChange={handleChange}
            required
            className="form-input"
          />

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            className="form-select"
          >
            <option value="Academic">Academic</option>
            <option value="Sports">Sports</option>
            <option value="Cultural">Cultural</option>
            <option value="Technical">Technical</option>
            <option value="Social">Social</option>
            <option value="Community Service">Community Service</option>
            <option value="Professional">Professional</option>
            <option value="Other">Other</option>
          </select>

          <input
            type="number"
            name="memberCount"
            placeholder="Member count"
            value={formData.memberCount}
            onChange={handleChange}
            required
            min="1"
            className="form-input"
          />

          <input
            type="date"
            name="establishedDate"
            placeholder="Established date"
            value={formData.establishedDate}
            onChange={handleChange}
            required
            className="form-input"
          />

          <textarea
            name="description"
            placeholder="Club description and activities..."
            value={formData.description}
            onChange={handleChange}
            required
            className="form-textarea"
            rows="4"
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            required
            className="form-select"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Under Review">Under Review</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-submit">
            {editId ? 'Update Club' : 'Add Club'}
          </button>
          {editId && onCancel && (
            <button type="button" onClick={onCancel} className="btn-cancel">
              Cancel
            </button>
          )}
          {successMessage && (
            <span className="success-message">{successMessage}</span>
          )}
        </div>
      </form>
    </div>
  );
}

export default ClubForm;