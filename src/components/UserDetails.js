import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const UserDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { formData } = location.state || {};

  if (!formData) {
    return (
      <div className="details-container">
        <h2>No Data Found</h2>
        <button className="back-btn" onClick={() => navigate('/')}>
          Go Back to Form
        </button>
      </div>
    );
  }

  const displayData = [
    { label: 'First Name', value: formData.firstName },
    { label: 'Last Name', value: formData.lastName },
    { label: 'Username', value: formData.username },
    { label: 'Email', value: formData.email },
    { label: 'Phone', value: `${formData.countryCode} ${formData.phoneNo}` },
    { label: 'Country', value: formData.country },
    { label: 'City', value: formData.city },
    { label: 'PAN', value: formData.pan },
    { label: 'Aadhaar', value: formData.aadhaar }
  ];

  return (
    <div className="details-container">
      <h2>✅ Registration Successful!</h2>
      <p>Here are your submitted details:</p>
      
      {displayData.map((item, index) => (
        <div key={index} className="detail-item">
          <span className="detail-label">{item.label}:</span>
          <span>{item.value}</span>
        </div>
      ))}
      
      <button className="back-btn" onClick={() => navigate('/')}>
        Back to Form
      </button>
    </div>
  );
};

export default UserDetails;