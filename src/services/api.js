import axios from 'axios';

const API_URL = 'https://api.leco.imthanuja.com/leco/check-balance';
// const API_URL = 'http://localhost:3001/leco/check-balance';

export const checkBalance = async (lecoNumber, name) => {
    try {
        const response = await axios.post(API_URL, {
            leco: lecoNumber,
            name: name,
        });
        return response.data;
    } catch (error) {
        console.error("Error checking balance:", error);
        throw error;
    }
};
