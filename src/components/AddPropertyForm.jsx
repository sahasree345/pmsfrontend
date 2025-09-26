import React, { useState } from 'react';
import '../styles/AddForms.css';

const AddPropertyForm = ({ onAddProperty, onCancel }) => {
  const [name, setName] = useState('');
  const [rent, setRent] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  const submitHandler = (e) => {
    e.preventDefault();
    if (!name || !rent || !location) {
      alert('Please fill out all required fields.');
      return;
    }
    const newProperty = {
      name,
      rent: +rent,
      location,
      description,
      image
    };
    onAddProperty(newProperty);
  };

  return (
    <div className="form-container">
      <form onSubmit={submitHandler}>
        <h3>Add New Property</h3>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="rent">Rent (₹)</label>
          <input type="number" id="rent" value={rent} onChange={(e) => setRent(e.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input type="text" id="location" value={location} onChange={(e) => setLocation(e.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
        </div>
        <div className="form-group">
          <label htmlFor="image">Image URL</label>
          <input type="text" id="image" value={image} onChange={(e) => setImage(e.target.value)} />
        </div>
        <div className="form-actions">
          <button type="button" className="cancel-btn" onClick={onCancel}>Cancel</button>
          <button type="submit" className="submit-btn">Add Property</button>
        </div>
      </form>
    </div>
  );
};

export default AddPropertyForm;