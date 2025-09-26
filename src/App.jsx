import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Properties from './components/Properties';
import Tenants from './components/Tenants';
import Payments from './components/Payments';
import Contact from './components/Contact';
import PropertyDetails from './components/PropertyDetails';
import SignUp from './components/SignUp';
import SignIn from './components/SignIn';
import './styles/App.css';

const DUMMY_PROPERTIES = [
  {
    id: 'p1',
    name: 'Apartment',
    rent: 20000,
    location: 'Hyderabad, Gachibowli',
    image: '/images/image1.jpeg',
    description: 'A modern 2BHK apartment located near IT hubs, shopping centers, and schools. The building has 24/7 security, lift access, and covered parking.'
  },
  {
    id: 'p2',
    name: 'Rajugari Family Home',
    rent: 8500,
    location: 'Vijayawada, Gandhi Nagar',
    image: '/images/image2.jpeg',
    description: 'A traditional single-story house with spacious rooms, tiled roof, and a small backyard. Suitable for families looking for affordable living.'
  },
  {
    id: 'p3',
    name: 'Luxury House',
    rent: 85000,
    location: 'Bangalore, Whitefield',
    image: '/images/image3.jpeg',
    description: 'A fully furnished 4BHK luxury villa with private garden, swimming pool, modular kitchen, and smart home features. Located in a premium gated community.'
  }
];

const DUMMY_TENANTS = [
  { id: 't1', name: 'John Doe', property: 'Luxury Downtown Apartment', contact: 'johndoe@email.com' },
  { id: 't2', name: 'Jane Smith', property: 'Suburban Family Home', contact: 'janesmith@email.com' }
];

const DUMMY_PAYMENTS = [
  { id: 'pm1', tenant: 'John Doe', property: 'Luxury Downtown Apartment', amount: 2500, date: '2025-09-01', status: 'Paid' },
  { id: 'pm2', tenant: 'Jane Smith', property: 'Suburban Family Home', amount: 1800, date: '2025-09-05', status: 'Pending' }
];

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [properties, setProperties] = useState(DUMMY_PROPERTIES);
  const [tenants, setTenants] = useState(DUMMY_TENANTS);
  const [payments, setPayments] = useState(DUMMY_PAYMENTS);
  const [users, setUsers] = useState([]); // New state to store registered users

  const addPropertyHandler = (newProperty) => {
    setProperties(prevProperties => [
      { ...newProperty, id: 'p' + (prevProperties.length + 1), image: newProperty.image || 'https://via.placeholder.com/400x300.png' },
      ...prevProperties
    ]);
  };

  const addTenantHandler = (newTenant) => {
    setTenants(prevTenants => [
      { ...newTenant, id: 't' + (prevTenants.length + 1) },
      ...prevTenants
    ]);
  };

  const addPaymentHandler = (newPayment) => {
    setPayments(prevPayments => [
      { ...newPayment, id: 'pm' + (prevPayments.length + 1) },
      ...prevPayments
    ]);
  };

  // Function to add a new user after successful signup
  const handleSignUp = (newUser) => {
    setUsers(prevUsers => [...prevUsers, newUser]);
    console.log('New user registered:', newUser);
  };

  // Function to set loggedIn state to true
  const handleSignIn = () => {
    setIsLoggedIn(true);
  };

  // Function to set loggedIn state to false
  const handleSignOut = () => {
    setIsLoggedIn(false);
  };

  return (
    <Router>
      <Navbar isLoggedIn={isLoggedIn} onSignOut={handleSignOut} />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Conditional rendering based on login status */}
          <Route path="/properties" element={isLoggedIn ? <Properties properties={properties} onAddProperty={addPropertyHandler} /> : <SignIn users={users} onSignIn={handleSignIn} />} />
          <Route path="/properties/:id" element={isLoggedIn ? <PropertyDetails properties={properties} /> : <SignIn users={users} onSignIn={handleSignIn} />} />
          <Route path="/tenants" element={isLoggedIn ? <Tenants tenants={tenants} properties={properties} onAddTenant={addTenantHandler} /> : <SignIn users={users} onSignIn={handleSignIn} />} />
          <Route path="/payments" element={isLoggedIn ? <Payments payments={payments} /> : <SignIn users={users} onSignIn={handleSignIn} />} />
          <Route path="/contact" element={isLoggedIn ? <Contact /> : <SignIn users={users} onSignIn={handleSignIn} />} />
          
          {/* Public routes for authentication */}
          <Route path="/signup" element={<SignUp onSignUp={handleSignUp} />} />
          <Route path="/signin" element={<SignIn users={users} onSignIn={handleSignIn} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;