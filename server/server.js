// server/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

// --- NEW: Import from @clerk/express ---
const { clerkMiddleware, requireAuth } = require('@clerk/express');

const app = express();
const port = process.env.PORT || 5001;

// --- Middleware ---
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

// --- NEW: Add Clerk middleware to the app ---
// It should be placed before your routes.
// This will automatically read your CLERK_SECRET_KEY and CLERK_PUBLISHABLE_KEY
app.use(clerkMiddleware());

// --- PostgreSQL Client ---
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

// --- API Routes ---

// PUBLIC ROUTE: Get all listed items (No auth needed)
app.get('/api/items', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM items ORDER BY created_at DESC');
        res.status(200).json(result.rows);
    } catch (error) {
        console.error('Error fetching items:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// PUBLIC ROUTE: Get a single item by ID (No auth needed)
app.get('/api/items/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query('SELECT * FROM items WHERE id = $1', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Item not found' });
        }
        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error(`Error fetching item ${id}:`, error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// --- From here on, all routes are PROTECTED ---
// The requireAuth() middleware will ensure only signed-in users can access them.

// PROTECTED ROUTE: Post a new item
app.post('/api/items', requireAuth(), async (req, res) => {
    const { itemName, description, category, locationFound, foundDate, imageUrl } = req.body;
    const userId = req.auth().userId; // `req.auth()` is automatically populated

    if (!itemName || !locationFound || !userId) {
        return res.status(400).json({ error: 'Missing required fields' });
    }
    try {
        const query = `
            INSERT INTO items (user_id, item_name, description, category, location_found, found_date, image_url)
            VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *;
        `;
        const values = [userId, itemName, description, category, locationFound, foundDate, imageUrl];
        const result = await pool.query(query, values);
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error('Error creating item:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// PROTECTED ROUTE: Get items listed by the current user
app.get('/api/my-listings', requireAuth(), async (req, res) => {
    const userId = req.auth().userId;
    try {
        const result = await pool.query('SELECT * FROM items WHERE user_id = $1 ORDER BY created_at DESC', [userId]);
        res.status(200).json(result.rows);
    } catch (error) {
        console.error('Error fetching user listings:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// PROTECTED ROUTE: Update an item
app.put('/api/items/:id', requireAuth(), async (req, res) => {
    const { id } = req.params;
    const userId = req.auth().userId;
    const { itemName, description, category, locationFound, foundDate, imageUrl } = req.body;

    try {
        const query = `
            UPDATE items SET item_name = $1, description = $2, category = $3, location_found = $4, found_date = $5, image_url = $6
            WHERE id = $7 AND user_id = $8 RETURNING *;
        `;
        const values = [itemName, description, category, locationFound, foundDate, imageUrl, id, userId];
        const result = await pool.query(query, values);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Item not found or you do not have permission to edit it.' });
        }
        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error(`Error updating item ${id}:`, error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// PROTECTED ROUTE: Delete an item
app.delete('/api/items/:id', requireAuth(), async (req, res) => {
    const { id } = req.params;
    const userId = req.auth().userId;

    try {
        const result = await pool.query('DELETE FROM items WHERE id = $1 AND user_id = $2 RETURNING *', [id, userId]);
        if (result.rowCount === 0) {
            return res.status(404).json({ error: 'Item not found or you do not have permission to delete it.' });
        }
        res.status(200).json({ message: 'Item deleted successfully' });
    } catch (error) {
        console.error(`Error deleting item ${id}:`, error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});