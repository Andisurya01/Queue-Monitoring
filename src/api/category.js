import axios from 'axios';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const getCategories = async () => {
    try {
        const response = await axios.get(`${API_URL}/category`);
        return response.data;
    } catch (error) {
        console.error('Error fetching categories:', error);
        throw error;
    }
}

export const getCategoryById = async (categoryId) => {
    try {
        const response = await axios.get(`${API_URL}/category/${categoryId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching category by ID:', error);
        throw error;
    }
}