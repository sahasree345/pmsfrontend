import React from 'react';
import { Link } from 'react-router-dom';

const PropertyCard = ({ property }) => {
  return (
    <div className="property-card">
      <img src={property.image} alt={property.name} />
      <div className="card-content">
        <h3>{property.name}</h3>
        <p className="card-rent">₹{property.rent}/month</p>
        <p className="card-location">{property.location}</p>
        <Link to={`/properties/${property.id}`} className="details-btn">View Details</Link>
      </div>
    </div>
  );
};

export default PropertyCard;