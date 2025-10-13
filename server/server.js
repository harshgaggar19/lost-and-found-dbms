require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const { clerkMiddleware, requireAuth, createClerkClient } = require('@clerk/express');

// Initialize Clerk
const clerk = createClerkClient({ secretKey: process.env.CLERK_SECRET_KEY });

const app = express();
const port = process.env.PORT || 5001;

// --- Middleware ---
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
app.use(clerkMiddleware());

// --- PostgreSQL Client ---
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

// --- API Routes ---

// --- User Syncing Route ---
app.post('/api/users/sync', requireAuth(), async (req, res) => {
    const clerkUser = await clerk.users.getUser(req.auth().userId);
    const { id, primaryEmailAddress, fullName } = clerkUser;
    
    try {
        const query = `
            INSERT INTO users (user_id, email, full_name)
            VALUES ($1, $2, $3)
            ON CONFLICT (user_id) DO NOTHING;
        `;
        await pool.query(query, [id, primaryEmailAddress.emailAddress, fullName]);
        res.status(201).json({ message: 'User synced successfully' });
    } catch (error) {
        console.error('Error syncing user:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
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


// --- Claim Routes ---

// POST a new claim for an item
app.post('/api/items/:id/claims', requireAuth(), async (req, res) => {
    const { id: itemId } = req.params;
    const { userId } = req.auth();
    const { claimMessage } = req.body;

    try {
        const query = `
            INSERT INTO claims (item_id, user_id, claim_message)
            VALUES ($1, $2, $3) RETURNING *;
        `;
        const result = await pool.query(query, [itemId, userId, claimMessage]);
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error('Error creating claim:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// GET all claims for a specific item (for the item owner)
app.get('/api/items/:id/claims', requireAuth(), async (req, res) => {
    const { id: itemId } = req.params;
    const { userId } = req.auth();

    try {
        // Security check: ensure the requester is the item owner
        const itemResult = await pool.query('SELECT user_id FROM items WHERE id = $1', [itemId]);
        if (itemResult.rows.length === 0 || itemResult.rows[0].user_id !== userId) {
            return res.status(403).json({ error: 'You are not authorized to view claims for this item.' });
        }

        const query = `
            SELECT c.*, u.full_name, u.email
            FROM claims c JOIN users u ON c.user_id = u.user_id
            WHERE c.item_id = $1 ORDER BY c.created_at DESC;
        `;
        const claimsResult = await pool.query(query, [itemId]);
        res.status(200).json(claimsResult.rows);
    } catch (error) {
        console.error('Error fetching claims for item:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// GET all claims made by the current user
app.get('/api/my-claims', requireAuth(), async (req, res) => {
    const { userId } = req.auth();
    try {
        const query = `
            SELECT c.*, i.item_name, i.image_url
            FROM claims c JOIN items i ON c.item_id = i.id
            WHERE c.user_id = $1 ORDER BY c.created_at DESC;
        `;
        const result = await pool.query(query, [userId]);
        res.status(200).json(result.rows);
    } catch (error) {
        console.error('Error fetching user claims:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// POST to approve a claim (calls the stored procedure)
app.post('/api/claims/approve', requireAuth(), async (req, res) => {
    const { claimId, itemId } = req.body;
    const { userId } = req.auth();

    try {
        // Security check: ensure the requester is the item owner
        const itemResult = await pool.query('SELECT user_id FROM items WHERE id = $1', [itemId]);
        if (itemResult.rows.length === 0 || itemResult.rows[0].user_id !== userId) {
            return res.status(403).json({ error: 'You are not authorized to approve claims for this item.' });
        }
        
        // Call the stored procedure
        await pool.query('CALL approve_claim($1, $2)', [claimId, itemId]);
        res.status(200).json({ message: 'Claim approved successfully.' });
    } catch (error) {
        console.error('Error approving claim:', error);
        res.status(500).json({ error: 'Error processing claim approval.' });
    }
});

// --- Report Route ---
app.get('/api/reports/items', requireAuth(), async (req, res) => {
    const { days = 7 } = req.query;
    const daysInt = parseInt(days, 10);

    if (isNaN(daysInt) || daysInt <= 0) {
        return res.status(400).json({ error: 'Please provide a valid number of days.' });
    }

    try {
        // Call the new function that returns structured data
        const result = await pool.query('SELECT * FROM generate_items_report_json($1)', [daysInt]);
        
        // Send the result as a JSON array
        res.status(200).json(result.rows);
    } catch (error) {
        console.error('Error generating items report:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});


app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});