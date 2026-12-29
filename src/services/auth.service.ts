import api from '../utils/axios';

export const signUpUser = async (userData: any) => {
    try {
        // Validate user data
        if (!userData.email || !userData.password) {
            throw new Error('Email and password are required');
        }
        const response = await api.post('/auth/register', userData);
        return response.data;
    }
    catch (error: any) {
        console.error('Error registering user:', error);
        throw error;
    }
}

export const signInUser = async (userData: any) => {
    try {
        // Validate user data
        if (!userData.email || !userData.password) {
            throw new Error('Email and password are required');
        }
        const response = await api.post('/auth/login', userData);

        return response.data;
    }
    catch (error: any) {
        console.error('Error signing in user:', error);
        throw error;
    }
}