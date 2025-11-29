import React from 'react';
import ContactForm from '../components/contact/ContactForm';

const Contact = () => {
    return (
        <div className="contact-page">
            <h1>Contact Us</h1>
            <p>We would love to hear from you! Please fill out the form below to get in touch.</p>
            <ContactForm />
        </div>
    );
};

export default Contact;