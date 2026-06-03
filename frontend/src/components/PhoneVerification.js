import React, { useState } from 'react';
import axios from 'axios';

const PhoneVerification = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: phone input, 2: code input

  const handleContinue = async () => {
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/send-otp', {
        phoneNumber: phoneNumber
      });
      setStep(2);
      alert('Code sent! Check your server console (terminal) for the code.');
    } catch (error) {
      alert('Error fetching verification code');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = () => {
    // Log the entered code to the browser console as requested
    console.log('User entered verification code:', verificationCode);
    alert(`Code logged to console: ${verificationCode}`);
  };

  return (
    <div style={{ padding: '20px' }}>
      {step === 1 ? (
        <>
          <h3>Enter Phone Number</h3>
          <input 
            type="tel" 
            placeholder="e.g. +1234567890" 
            value={phoneNumber} 
            onChange={(e) => setPhoneNumber(e.target.value)} 
          />
          <button onClick={handleContinue} disabled={loading}>
            {loading ? 'Sending...' : 'Continue'}
          </button>
        </>
      ) : (
        <>
          <h3>Enter Verification Code</h3>
          <p>Sent to {phoneNumber}</p>
          <input 
            type="text" 
            placeholder="6-digit code" 
            value={verificationCode} 
            onChange={(e) => setVerificationCode(e.target.value)} 
          />
          <button onClick={handleVerify}>Verify</button>
          <button onClick={() => setStep(1)} style={{ marginLeft: '10px' }}>Back</button>
        </>
      )}
    </div>
  );
};

export default PhoneVerification;