import React, { useState } from 'react'
import './Second.css';
import axios from 'axios';
import { useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import Header from '../Header/Header';
import image from '../../assets/group.png';


export default function Second() {
    const location = useLocation();


const [form, setForm] = useState({
  companyName: location.state?.companyName || '',
  email: location.state?.email || '',   
  numberOfEmployees: '',
  fullName: '',
  phone: ''
});

const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // --------------------- handleChange -----------

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    // ---------------------- handlesubmit ----------
   const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const { companyName, numberOfEmployees, fullName, phone } = form;

    if (!companyName || !numberOfEmployees || !fullName || !phone) {
      setError('Please fill all fields');
      return;
    }

    try {
      setLoading(true);

   await axios.post('http://localhost:5000/api/auth/employer', {
  email: form.email,
  numberOfEmployees: form.numberOfEmployees,
  fullName: form.fullName,
  phone: form.phone,
});

      navigate('/third');
    } catch (err) {
      setError(
        err?.response?.data?.message || 'Something went wrong'
      );
    } finally {
      setLoading(false);
    }
  };
    return (
        <div className='main-container' id='second'>
            <Header />
            <main className="register-wrapper">
                {/* LEFT DARK PANEL */}
                <aside className="sidebar">
                    <div className="circle"></div>
                    <div className="circle_two"></div>
                </aside>

                {/* LIGHT AREA + FORM CARD */}
                <section className="content-area">
                    <div className="bubbles-bg" aria-hidden="true" />

                    <div className="card">
                        {/* Top Heading and Paragraph */}
                        <header className="card-header">
                            <h2>Include Details</h2>
                            <p className="subtitle">
                                You  haven't posted a job before so you'll need to create an employer account.      </p>
                        </header>

                        {/* Main Body - Form Left + Image Right */}
                        <div className="card-body">
                            <div className="form-section">
                                <form className="form" onSubmit={handleSubmit}>
                                    <label>
                                        <span>Your Company Name</span>
                                        <input name="companyName" type="text" placeholder="Enter your Company Name" value={form.companyName} onChange={handleChange} required />
                                    </label>

                                    <label>
                                        <span>Your Comapany's number of employees</span>
                                        <input name="numberOfEmployees" type="text" placeholder="No.of Employees" value={form.numberOfEmployees} onChange={handleChange} required />
                                    </label>

                                     <label>
                                        <span>Your Full Name</span>
                                        <input name="fullName" type="text" placeholder="Your Full Name" value={form.fullName} onChange={handleChange} required />
                                    </label>

                                     <label>
                                        <span>Your Contact Number</span>
                                        <input name="phone" type="text" placeholder="Your Contact Number" value={form.phone} onChange={handleChange} required />
                                    </label>

                                    <div className="buttons">
                                        <button
                                            type="button"
                                            className="back-btn"
                                            onClick={() => navigate(-1)}
                                        >
                                            Back
                                        </button>

                                        <button
                                            type="submit"
                                            className="cta-btn"
                                            disabled={loading}
                                        >
                                            {loading ? 'Saving…' : 'Continue'} 
                                        </button>
                                    </div>

                                </form>

                                {error && (
                                    <p style={{ color: 'red', marginTop: '0.5rem' }}>{error}</p>
                                )}

                                <p className="legal">
                                    By creating an account, you agree to BridgeConnect&nbsp;
                                    <a href="#">Terms of Service</a>,&nbsp;
                                    <a href="#">Cookie Policy</a> and <a href="#">Privacy Policy</a>.
                                </p>
                            </div>

                            <div className="image-section">
                                <img src={image} alt="Vector" className="vector-image" />
                            </div>
                        </div>
                    </div>
                </section>

            </main>
        </div>
    )
}
