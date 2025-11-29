import React from 'react';
import { Link } from 'react-router-dom';
import './Navigation.css';

const Navigation: React.FC = () => {
    return (
        <nav className="navigation">
            <ul className="navigation-list">
                <li className="navigation-item">
                    <Link to="/" className="navigation-link">Home</Link>
                </li>
                <li className="navigation-item">
                    <Link to="/menu" className="navigation-link">Menu</Link>
                </li>
                <li className="navigation-item">
                    <Link to="/reservations" className="navigation-link">Reservations</Link>
                </li>
                <li className="navigation-item">
                    <Link to="/gallery" className="navigation-link">Gallery</Link>
                </li>
                <li className="navigation-item">
                    <Link to="/events" className="navigation-link">Events</Link>
                </li>
                <li className="navigation-item">
                    <Link to="/contact" className="navigation-link">Contact</Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navigation;