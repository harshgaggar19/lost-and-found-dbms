import axios from 'axios';

const apiClient = axios.create({
    // baseURL: import.meta.env.VITE_API_URL,
    baseURL: '/api',
});

// Helper to get the auth token
const getAuthHeader = async (getToken) => {
    const token = await getToken();
    return { headers: { Authorization: `Bearer ${token}` } };
};

// --- Item Functions ---
export const getAllItems = () => apiClient.get('/items');
export const getItemById = (id) => apiClient.get(`/items/${id}`);
export const getMyListings = (getToken) => getAuthHeader(getToken).then(config => apiClient.get('/my-listings', config));
export const createItem = (itemData, getToken) => getAuthHeader(getToken).then(config => apiClient.post('/items', itemData, config));
export const updateItem = (id, itemData, getToken) => getAuthHeader(getToken).then(config => apiClient.put(`/items/${id}`, itemData, config));
export const deleteItem = (id, getToken) => getAuthHeader(getToken).then(config => apiClient.delete(`/items/${id}`, config));
export const syncUser = (getToken) => getAuthHeader(getToken).then(config => apiClient.post('/users/sync', {}, config));

// --- Claim Functions ---
export const createClaim = (itemId, claimData, getToken) => getAuthHeader(getToken).then(config => apiClient.post(`/items/${itemId}/claims`, claimData, config));
export const getClaimsForItem = (itemId, getToken) => getAuthHeader(getToken).then(config => apiClient.get(`/items/${itemId}/claims`, config));
export const getMyClaims = (getToken) => getAuthHeader(getToken).then(config => apiClient.get('/my-claims', config));
export const approveClaim = (data, getToken) => getAuthHeader(getToken).then(config => apiClient.post('/claims/approve', data, config));

// --- Report Function ---
export const getItemsReport = (days, getToken) => 
    getAuthHeader(getToken).then(config => 
        apiClient.get(`/reports/items?days=${days}`, config)
    );