import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Fifth.css';
import image from '../../assets/jobportal_img.png';
import Header from '../Header/Header';


export default function Fifth() {

    const [form, setForm] = useState({ inviteAutomatically: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const location = useLocation();

    /* ---------- change handler ---------- */
    const handleChange = e =>
        setForm({ ...form, [e.target.name]: e.target.value });

    /* ---------- submit handler ---------- */
    const handleSubmit = async e => {
        e.preventDefault();
        setError('');

                   const jobId = localStorage.getItem('jobId');
                   console.log(jobId);

        if (!form.inviteAutomatically) {
            setError('Please select an option');
            return;
        }

          if (!jobId) {
    setError('Job ID not found in local storage');
    return;
  }

        try {
            setLoading(true);
         


            await axios.post("http://localhost:5000/api/job/update-interview-settings", {
                jobId,
                inviteAutomatically: form.inviteAutomatically === 'true'
            });

            navigate('/sixth');
        } catch (err) {
            setError(err?.response?.data?.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };



    return (
        <div className='main-container' id='fifth'>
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
                            <h2>Introductory Calls</h2>
                            <p className="subtitle">
                                You  haven't posted a job before so you'll need to create an employer account.      </p>
                        </header>

                        {/* Main Body - Form Left + Image Right */}
                        <div className="card-body">
                            <div className="form-section">
                                <form className="form" onSubmit={handleSubmit}>
                                    <div className="radio-option">
                                        <label htmlFor="auto">
                                            Automatically invite candidates a call
                                        </label>
                                        <input
                                            type="radio"
                                            id="auto"
                                            name="inviteAutomatically"
                                            value="true"
                                            checked={form.inviteAutomatically === "true"}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>


                                    <div className="radio-option">
                                        <label htmlFor="manual">
                                            Don't Automatically invite candidates a call
                                        </label>
                                        <input
                                            type="radio"
                                            id="manual"
                                            name="inviteAutomatically"
                                            value="false"
                                            checked={form.inviteAutomatically === "false"} onChange={handleChange}
                                        />
                                    </div>

                                    <div className="buttons">
                                        <button
                                            type="button"
                                            className="back-btn"
                                            onClick={() => navigate(-1)}
                                        >
                                            Back
                                        </button>

                                        <button type="submit" className="cta-btn" disabled={loading}>
                                            {loading ? 'Saving…' : 'Confirm'}
                                        </button>
                                    </div>

                                </form>
                                {error && (
                                    <p className="error-message">{error}</p>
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
