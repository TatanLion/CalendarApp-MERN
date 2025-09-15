import axios from 'axios';
import { getEnvVariables } from '../helpers';

const { VITE_API_URL } = getEnvVariables();

const calendarApi = axios.create({
    baseURL: VITE_API_URL,
});


// !Todo: configurar interceptores
calendarApi.interceptors.request.use( config => {
    const token = localStorage.getItem('token') || '';
    config.headers = {
        ...config.headers,
        'x-token': token
    }
    return config;
});

export default calendarApi;
