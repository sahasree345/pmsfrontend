import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/Properties.css';

const PropertyDetails = ({ properties }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const property = properties.find(p => p.id === id);

  if (!property) {
    return <div className="details-container">Property not found.</div>;
  }

  return (
    <div className="details-container">
      <button onClick={() => navigate('/properties')} className="back-btn">← Back to Properties</button>
      <div className="details-content">
        <img src={property.image} alt={property.name} className="details-image" />
        <div className="details-info">
          <h1>{property.name}</h1>
          <p><strong>Location:</strong> {property.location}</p>
          <p><strong>Monthly Rent:</strong> ${property.rent}</p>
          <p><strong>Description:</strong> {property.description}</p>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;