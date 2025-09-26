import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AddTenantForm from './AddTenantForm';
import '../styles/Tenants.css';

const Tenants = () => {
  const [tenants, setTenants] = useState([]);
  const [properties, setProperties] = useState([]);
  const [isFormVisible, setIsFormVisible] = useState(false);

  useEffect(() => {
    fetchTenants();
    fetchProperties();
  }, []);

  const fetchTenants = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/tenants');
      setTenants(response.data);
    } catch (error) {
      console.error('Error fetching tenants:', error);
    }
  };

  const fetchProperties = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/properties');
      setProperties(response.data);
    } catch (error) {
      console.error('Error fetching properties:', error);
    }
  };

  const showFormHandler = () => {
    setIsFormVisible(true);
  };

  const hideFormHandler = () => {
    setIsFormVisible(false);
  };

  const addTenantHandler = async (newTenant) => {
    try {
      await axios.post('http://localhost:8080/api/tenants', newTenant);
      fetchTenants();
      hideFormHandler();
    } catch (error) {
      console.error('Error adding tenant:', error);
    }
  };

  return (
    <div className="tenants-page">
      <h2>Tenants</h2>
      <button onClick={showFormHandler} className="add-btn">Add New Tenant</button>
      {isFormVisible && (
        <div className="modal-backdrop">
          <AddTenantForm onAddTenant={addTenantHandler} onCancel={hideFormHandler} properties={properties} />
        </div>
      )}
      <ul className="tenants-list">
        <li className="list-header">
          <span>Name</span>
          <span>Property</span>
          <span>Contact Info</span>
        </li>
        {tenants.map(tenant => (
          <li key={tenant.id} className="tenant-item">
            <span>{tenant.name}</span>
            <span>{tenant.propertyRented}</span>
            <span>{tenant.contact}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Tenants;