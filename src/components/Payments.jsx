import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/Payments.css';

const Payments = () => {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/payments');
      setPayments(response.data);
    } catch (error) {
      console.error('Error fetching payments:', error);
    }
  };

  return (
    <div className="payments-page">
      <h2>Rent Payments</h2>
      <ul className="payments-list">
        <li className="list-header">
          <span>Tenant</span>
          <span>Property</span>
          <span>Amount</span>
          <span>Date</span>
          <span>Status</span>
        </li>
        {payments.map(payment => (
          <li key={payment.id} className="payment-item">
            <span>{payment.tenantName}</span>
            <span>{payment.propertyName}</span>
            <span>₹{payment.amount}</span>
            <span>{payment.date}</span>
            <span className={`status ${payment.status.toLowerCase()}`}>{payment.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Payments;