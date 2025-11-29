import React from 'react';
import ReservationForm from '../components/reservation/ReservationForm';

const Reservations: React.FC = () => {
    return (
        <div className="reservations-page">
            <h1 className="page-title">Make a Reservation</h1>
            <ReservationForm />
        </div>
    );
};

export default Reservations;