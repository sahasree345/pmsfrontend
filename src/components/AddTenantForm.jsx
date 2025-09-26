import React, { useState } from 'react';
import '../styles/AddForms.css';

const AddTenantForm = ({ onAddTenant, onCancel, properties }) => {
  const [name, setName] = useState('');
  const [property, setProperty] = useState('');
  const [contact, setContact] = useState('');

  const submitHandler = (e) => {
    e.preventDefault();
    if (!name || !property || !contact) {
      alert('Please fill out all fields.');
      return;
    }
    const newTenant = {
      name,
      property,
      contact
    };
    onAddTenant(newTenant);
  };

  return (
    <div className="form-container">
      <form onSubmit={submitHandler}>
        <h3>Add New Tenant</h3>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="property">Rented Property</label>
          <select id="property" value={property} onChange={(e) => setProperty(e.target.value)} required>
            <option value="">-- Select a Property --</option>
            {properties.map(prop => (
              <option key={prop.id} value={prop.name}>{prop.name}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="contact">Contact Info</label>
          <input type="text" id="contact" value={contact} onChange={(e) => setContact(e.target.value)} required />
        </div>
        <div className="form-actions">
          <button type="button" className="cancel-btn" onClick={onCancel}>Cancel</button>
          <button type="submit" className="submit-btn">Add Tenant</button>
        </div>
      </form>
    </div>
  );
};

export default AddTenantForm;