import axios from 'axios';

const API_URL = 'https://api.example.com/reservations';

export const createReservation = async (reservationData) => {
    try {
        const response = await axios.post(API_URL, reservationData);
        return response.data;
    } catch (error) {
        throw new Error('Error creating reservation: ' + error.message);
    }
};

export const getReservations = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching reservations: ' + error.message);
    }
};

export const cancelReservation = async (reservationId) => {
    try {
        const response = await axios.delete(`${API_URL}/${reservationId}`);
        return response.data;
    } catch (error) {
        throw new Error('Error canceling reservation: ' + error.message);
    }
};