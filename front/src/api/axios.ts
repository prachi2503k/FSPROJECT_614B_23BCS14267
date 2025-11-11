
import axios from 'axios';

// Ensure that this is pointing to your backend URL
const API = axios.create({
  baseURL: 'http://localhost:5000/api',  // Your backend URL
  headers: {
    'Content-Type': 'application/json',
  },
});

export default API;
