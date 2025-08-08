import React, { useState } from 'react'
import './Third.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Header from '../Header/Header';
import image from '../../assets/jobportal_img.png';


export default function Third() {

    const [form, setForm] = useState({ jobTitle: "", jobLocationType: "" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // ---------------------- handlechange ---------------

    const handleChange = (e) => {
        setForm(
            { ...form, [e.target.name]: e.target.value }
        )
    }

    // ------------------------ handlesubmit ---------------
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

      if (!form.jobTitle || !form.jobLocationType) {
            setError("Please fill all fields");
            return;
        }

  try {
  setLoading(true);

  const res = await axios.post(
    'http://localhost:5000/api/job/create-job',
    {
      jobTitle: form.jobTitle,
      jobLocationType: form.jobLocationType,
    }
  );

  const jobId = res.data.jobId;        
   localStorage.setItem('jobId', jobId);
    console.log('Saved Job ID:', jobId);

  navigate('/fourth');
}

        catch (err) {
            setError("Something went wrong");
        }
        finally {
            setLoading(false);
        }
    }

    return (
        <div className='main-container' id='third'>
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
                            <h2>Provide Basic Information</h2>
                            <p className="subtitle">
                                You  haven't posted a job before so you'll need to create an employer account.                            </p>
                        </header>

                        {/* Main Body - Form Left + Image Right */}
                        <div className="card-body">
                            <div className="form-section">
                                <form className="form" onSubmit={handleSubmit}>
                                    <label>
                                        <span>Job Title</span>
                                        <input name="jobTitle" type="text" placeholder="Enter your Job title" value={form.jobTitle} onChange={handleChange} />
                                    </label>

                                    <label>
                                        <span>Which option best describe's this job location?</span>
                                        <input name="jobLocationType" type="text" placeholder="Location" value={form.jobLocationType} onChange={handleChange} />
                                    </label>

                                    <div className="buttons" style={{ marginTop: "1rem" }}>
                                        <button
                                            type="button"
                                            className="back-btn"
                                            onClick={() => navigate(-1)}  /* back one page */
                                        >
                                            Back
                                        </button>

                                        <button
                                            type="submit"
                                            className="cta-btn"
                                            disabled={loading}
                                        >
                                            {loading ? "Saving…" : "Continue"}
                                        </button>
                                    </div>

                                </form>

                                {
                                    error && (
                                         <p style={{ color: "red", marginTop: "0.5rem" }}>{error}</p>
                                    )
                                }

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
