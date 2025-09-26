import React, { useState, useEffect } from 'react';
import axios from 'axios';
import PropertyCard from './PropertyCard';
import AddPropertyForm from './AddPropertyForm';
import '../styles/Properties.css';

const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [isFormVisible, setIsFormVisible] = useState(false);

  useEffect(() => {
    fetchProperties();
  }, []);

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

  const addPropertyHandler = async (newProperty) => {
    try {
      await axios.post('http://localhost:8080/api/properties', newProperty);
      fetchProperties();
      hideFormHandler();
    } catch (error) {
      console.error('Error adding property:', error);
    }
  };

  return (
    <div className="properties-page">
      <h2>Properties</h2>
      <button onClick={showFormHandler} className="add-btn">Add New Property</button>
      {isFormVisible && (
        <div className="modal-backdrop">
          <AddPropertyForm onAddProperty={addPropertyHandler} onCancel={hideFormHandler} />
        </div>
      )}
      <div className="properties-list">
        {properties.map(property => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
};

export default Properties;