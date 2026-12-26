import React from "react";

function Profile() {
  return (
    <div className="main">
      <div className="profile-wrapper">
        <div className="profile-box">
          <div className="profile-top">
            <div className="profile-avatar">M</div>

            <div className="profile-info">
              <h2>Mohamed Aslam</h2>
              <p>Frontend Developer</p>
            </div>
          </div>

          <div className="profile-details">
            <div className="profile-row">
              <span className="label">Email</span>
              <span className="value">mhdaslam051103@gmail.com</span>
            </div>

            <div className="profile-row">
              <span className="label">Phone</span>
              <span className="value">+91 88703 61551</span>
            </div>

            <div className="profile-row">
              <span className="label">Location</span>
              <span className="value">Theni, India</span>
            </div>

            <div className="profile-row">
              <span className="label">Role</span>
              <span className="value">IT Graduate</span>
            </div>

            <div className="profile-row">
              <span className="label">Status</span>
              <span className="status-badge">Active</span>
            </div>
          </div>

          <button className="profile-edit-btn">Edit Profile</button>
        </div>
      </div>
    </div>
  );
}

export default Profile;