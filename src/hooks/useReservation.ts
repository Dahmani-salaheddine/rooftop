import { useState } from 'react';

const useReservation = () => {
    const [reservationData, setReservationData] = useState({
        name: '',
        email: '',
        date: '',
        time: '',
        guests: 1,
    });

    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setReservationData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const resetForm = () => {
        setReservationData({
            name: '',
            email: '',
            date: '',
            time: '',
            guests: 1,
        });
        setSuccess(false);
        setError('');
    };

    const submitReservation = async () => {
        try {
            // Replace with actual API call
            // await api.submitReservation(reservationData);
            setSuccess(true);
            resetForm();
        } catch (err) {
            setError('Failed to submit reservation. Please try again.');
        }
    };

    return {
        reservationData,
        error,
        success,
        handleChange,
        submitReservation,
    };
};

export default useReservation;