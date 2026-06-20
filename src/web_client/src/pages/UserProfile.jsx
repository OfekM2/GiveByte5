import React, { useState, useEffect } from 'react';
import './UserProfile.css';

const UserProfile = ({ user }) => {
    // State to hold the fetched user data from the server
    const [profileData, setProfileData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUserProfile = async () => {
            // Ensure we have a user object with an ID before fetching
            if (!user?.id) {
                setError("User context is missing.");
                setIsLoading(false);
                return;
            }

            try {
                const response = await fetch(`${process.env.REACT_APP_API_URL}/api/users/${user.id}`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    }
                });

                if (!response.ok) {
                    throw new Error('Failed to fetch user profile');
                }

                const data = await response.json();
                setProfileData(data);
            } catch (err) {
                console.error("Error fetching profile:", err);
                setError("Could not load profile data.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchUserProfile();
    }, [user]);

    // Render loading state
    if (isLoading) {
        return <div className="profile-loading">Loading profile...</div>;
    }

    // Render error state
    if (error) {
        return <div className="profile-error">{error}</div>;
    }

    // Safety check just in case profileData is null
    if (!profileData) return null;

    return (
        <div className="profile-page-wrapper">
            <div className="profile-container">
                
                {/* Profile Header */}
                <div className="profile-header">
                    <div className="image-wrapper">
                        {profileData.image ? (
                            <img src={profileData.image} alt={profileData.name} className="profile-avatar" />
                        ) : (
                            <div className="profile-avatar-placeholder">
                                {profileData.name ? profileData.name.charAt(0).toUpperCase() : 'U'}
                            </div>
                        )}
                    </div>
                    <h1 className="profile-title">{profileData.name}</h1>
                    <p className="profile-subtitle">@{profileData.username}</p>
                </div>

                {/* Profile Details List */}
                <div className="profile-details">
                    
                    <div className="detail-item">
                        <span className="detail-label">Email Address</span>
                        <span className="detail-value">{profileData.email || 'Not provided'}</span>
                    </div>

                    <div className="detail-item">
                        <span className="detail-label">Phone Number</span>
                        <span className="detail-value">{profileData.phoneNumber || 'Not provided'}</span>
                    </div>

                    <div className="detail-item">
                        <span className="detail-label">Delivery Coordinates (X, Y)</span>
                        <span className="detail-value">
                            {profileData.address && profileData.address.x != null && profileData.address.y != null 
                                ? `${profileData.address.x}, ${profileData.address.y}` 
                                : 'Not provided'}
                        </span>
                    </div>

                    <div className="detail-item">
                        <span className="detail-label">Account Type</span>
                        <span className="detail-value role-badge">{profileData.role || 'Customer'}</span>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default UserProfile;