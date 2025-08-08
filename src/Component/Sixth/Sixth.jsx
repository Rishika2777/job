import React, { useEffect, useState } from 'react';
import './Sixth.css';
import Header from '../Header/Header';
import image from '../../assets/verify.png';

export default function Sixth() {
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState(null); // success, error, or null

  useEffect(() => {
    const submitData = async () => {
      try {
        // Example API endpoint - replace with yours
        const response = await fetch('https://yourapi.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: 'John Doe',
            email: 'john@example.com',
            // add your form data here
          }),
        });

        if (response.ok) {
          setStatus('success');
        } else {
          setStatus('error');
        }
      } catch (error) {
        console.error('Error submitting:', error);
        setStatus('error');
      } finally {
        setLoading(false);
      }
    };

    submitData();
  }, []);

  if (loading) {
    return <h2>Submitting your application...</h2>;
  }

  return (
    <div className='sixth' id='sixth'>
      <Header />
      {status === 'success' ? (
        <>
          <img src={image} alt="image not found" />
          <h1>Application Successfully Submitted</h1>
          <button onClick={() => window.location.href = '/'}>Back to Page</button>
        </>
      ) : (
        <>
          <h1>Submission Failed</h1>
          <button onClick={() => window.location.reload()}>Try Again</button>
        </>
      )}
    </div>
  );
}
