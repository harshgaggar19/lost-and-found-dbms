import axios from 'axios';

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

// Helper to get the auth token
const getAuthHeader = async (getToken) => {
    const token = await getToken();
    return { headers: { Authorization: `Bearer ${token}` } };
};

// --- Item Functions ---
export const getAllItems = () => apiClient.get('/api/items');
export const getItemById = (id) => apiClient.get(`/api/items/${id}`);
export const getMyListings = (getToken) => getAuthHeader(getToken).then(config => apiClient.get('/api/my-listings', config));
export const createItem = (itemData, getToken) => getAuthHeader(getToken).then(config => apiClient.post('/api/items', itemData, config));
export const updateItem = (id, itemData, getToken) => getAuthHeader(getToken).then(config => apiClient.put(`/api/items/${id}`, itemData, config));
export const deleteItem = (id, getToken) => getAuthHeader(getToken).then(config => apiClient.delete(`/api/items/${id}`, config));