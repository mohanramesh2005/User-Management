import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FaEdit, FaTrash, FaArrowLeft, FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCalendar, FaVenusMars } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { userAPI } from '../../services/api';
import './UserView.css';

const UserView = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser();
  }, [id]);

  const fetchUser = async () => {
    try {
      setLoading(true);
      const response = await userAPI.getUserById(id);
      setUser(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching user:', error);
      toast.error('Failed to fetch user details');
      setLoading(false);
      navigate('/');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await userAPI.deleteUser(id);
        toast.success('User deleted successfully');
        navigate('/');
      } catch (error) {
        console.error('Error deleting user:', error);
        toast.error('Failed to delete user');
      }
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const calculateAge = (dateString) => {
    const birthDate = new Date(dateString);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading user details...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="error-container">
        <p>User not found</p>
        <button onClick={() => navigate('/')} className="back-btn">
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="user-view-container">
      <div className="view-header">
        <button onClick={() => navigate('/')} className="back-button">
          <FaArrowLeft /> Back to List
        </button>
        <div className="header-actions">
          <button onClick={() => navigate(`/edit/${id}`)} className="edit-action-btn">
            <FaEdit /> Edit
          </button>
          <button onClick={handleDelete} className="delete-action-btn">
            <FaTrash /> Delete
          </button>
        </div>
      </div>

      <div className="user-card">
        <div className="user-card-header">
          <div className="user-avatar">
            <FaUser />
          </div>
          <div className="user-basic-info">
            <h1>{`${user.firstName} ${user.lastName}`}</h1>
            <p className="user-email">
              <FaEnvelope /> {user.email}
            </p>
            <p className="user-phone">
              <FaPhone /> {user.phone}
            </p>
          </div>
        </div>

        <div className="user-details-grid">
          <div className="detail-section">
            <h2>Personal Information</h2>
            <div className="detail-group">
              <div className="detail-item">
                <span className="detail-label">
                  <FaCalendar /> Date of Birth
                </span>
                <span className="detail-value">
                  {formatDate(user.dateOfBirth)} ({calculateAge(user.dateOfBirth)} years old)
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">
                  <FaVenusMars /> Gender
                </span>
                <span className="detail-value">{user.gender}</span>
              </div>
            </div>
          </div>

          <div className="detail-section">
            <h2>Contact Information</h2>
            <div className="detail-group">
              <div className="detail-item">
                <span className="detail-label">
                  <FaEnvelope /> Email
                </span>
                <span className="detail-value">{user.email}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">
                  <FaPhone /> Phone
                </span>
                <span className="detail-value">{user.phone}</span>
              </div>
            </div>
          </div>

          <div className="detail-section full-width">
            <h2>Address Information</h2>
            <div className="detail-group">
              <div className="detail-item">
                <span className="detail-label">
                  <FaMapMarkerAlt /> Street Address
                </span>
                <span className="detail-value">{user.address}</span>
              </div>
              <div className="detail-row">
                <div className="detail-item">
                  <span className="detail-label">City</span>
                  <span className="detail-value">{user.city}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">State</span>
                  <span className="detail-value">{user.state}</span>
                </div>
              </div>
              <div className="detail-row">
                <div className="detail-item">
                  <span className="detail-label">Zip Code</span>
                  <span className="detail-value">{user.zipCode}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Country</span>
                  <span className="detail-value">{user.country}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="detail-section full-width">
            <h2>Account Information</h2>
            <div className="detail-group">
              <div className="detail-row">
                <div className="detail-item">
                  <span className="detail-label">Created At</span>
                  <span className="detail-value">{formatDate(user.createdAt)}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Last Updated</span>
                  <span className="detail-value">{formatDate(user.updatedAt)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserView;
