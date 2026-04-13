import axios from 'axios';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const getTicketsByCategory = async (categoryId) => {
    try {
        const response = await axios.get(`${API_URL}/ticket/category/${categoryId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching tickets by category:', error);
        throw error;
    }
}

export const getCurrentTicket = async (categoryId) => {
    try {
        const response = await axios.get(`${API_URL}/ticket/current/${categoryId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching current ticket:', error);
        throw error;
    }
}