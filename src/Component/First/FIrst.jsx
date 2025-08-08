import React, { useState } from 'react';
import './First.css';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import Header from '../Header/Header';
import image from '../../assets/jobportal_img.png';



export default function FIrst() {
    const location = useLocation();

    const [form, setForm] = useState({ company: "", email: "" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    // -------------------- handlechange ------------
    const handleChange = (e) =>
        setForm({
            ...form, [e.target.name]: e.target.value
        });


    // ------------- handlesubmit ----------

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!form.company || !form.email) {
            setError("Please fill all feilds");
            return;
        }

        try {
            setLoading('');
            await axios.post("http://localhost:5000/api/auth/register", {
                companyName: form.company,
                email: form.email,
            });
            navigate('/second', {
                state: {
                    companyName: form.company,
                    email: form.email
                }
            });
        }

        catch (err) {
            setError(
                err?.response?.data?.message || "Something went wrong"
            );
        }

        finally {
            setLoading(false);
        }
    };



    return (
        <div className='main-container' id='first'>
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
                            <h2>Let's Create Your Account</h2>
                            <p className="subtitle">
                                Already have an account? <a href="#">Sign in</a>
                            </p>
                        </header>

                        {/* Main Body - Form Left + Image Right */}
                        <div className="card-body">
                            <div className="form-section">
                                <form className="form" onSubmit={handleSubmit}>
                                    <label>
                                        <span>Company Name</span>
                                        <input name="company" type="text" placeholder="Enter your company name" value={form.company} onChange={handleChange} />
                                    </label>

                                    <label>
                                        <span>Email</span>
                                        <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handleChange} />
                                    </label>

                                    <button className="cta-btn" type="submit" disabled={loading}>
                                        {loading ? "Creating…" : "Continue"}
                                    </button>
                                </form>

                                {
                                    error && (
                                        <p style={{ color: "red", marginTop: "0.6rem" }}>{error}</p>
                                    )
                                }

                                <p className="legal">
                                    By creating an account, you agree to BridgeConnect&nbsp;
                                    <a href="#">Terms of Service</a>,&nbsp;
                                    <a href="#">Cookie Policy</a> and&nbsp;
                                    <a href="#">Privacy Policy</a>.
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
