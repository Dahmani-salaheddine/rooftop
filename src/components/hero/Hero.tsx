import React from 'react';
import './Hero.css'; // Assuming you will create a CSS file for styling

const Hero: React.FC = () => {
    return (
        <div className="hero">
            <div className="hero-content">
                <h1 className="hero-title">The Rooftop</h1>
                <p className="hero-subtitle">Experience dining like never before</p>
                <div className="hero-buttons">
                    <button className="btn-reserve">Make a Reservation</button>
                    <button className="btn-menu">View Menu</button>
                </div>
            </div>
        </div>
    );
};

export default Hero;