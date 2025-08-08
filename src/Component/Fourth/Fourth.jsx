import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../Header/Header'
import image from '../../assets/jobportal_img.png';


export default function Fourth() {
    const [form, setForm] = useState({ jobType: "", jobSchedule: "" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // ---------------------- handlechange ---------------

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    // ------------------------ handlesubmit ---------------
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!form.jobType || !form.jobSchedule) {
            setError('please fill all fields');
            return;
        }

        try {
            setLoading(true);
            await axios.post("http://localhost:5000/api/job/update-details", {
                jobType: form.jobType,
                jobSchedule: form.jobSchedule,
            });
            navigate('/fifth');
        }

        catch (err) {
            setError("Something went wrong");
        }
        finally {
            setLoading(false);
        }
    }
    return (
        <div className='main-container' id='fourth'>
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
                                        <span>What is the Job Type</span>
                                        <input name="jobType" type="text" placeholder="Enter your Job Type" value={form.jobType} onChange={handleChange} required />
                                    </label>

                                    <label>
                                        <span>What is the schedule for this job</span>
                                        <input name="jobSchedule" type="text" value={form.jobSchedule} placeholder="e.g. Full-time , Part-time" onChange={handleChange} required />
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
                                        <p style={{ color: "red", marginTop: "12px" }}>{error}</p>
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
