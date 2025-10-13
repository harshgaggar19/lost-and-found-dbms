-- Drop existing tables in reverse order of dependency
DROP TABLE IF EXISTS item_history;
DROP TABLE IF EXISTS claims;
DROP TABLE IF EXISTS items;
DROP TABLE IF EXISTS users;

-- Recreate the new schema
-- 1. USERS TABLE
CREATE TABLE users (
    user_id VARCHAR(255) PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    full_name VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. ITEMS TABLE
CREATE TABLE items (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(255) NOT NULL REFERENCES users(user_id),
    item_name VARCHAR(100) NOT NULL,
    description TEXT,
    category VARCHAR(50),
    location_found VARCHAR(255),
    found_date DATE,
    image_url VARCHAR(255),
    status VARCHAR(50) DEFAULT 'available' CHECK (status IN ('available', 'claimed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. CLAIMS TABLE
CREATE TABLE claims (
    id SERIAL PRIMARY KEY,
    item_id INTEGER NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    user_id VARCHAR(255) NOT NULL REFERENCES users(user_id),
    claim_message TEXT,
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. ITEM_HISTORY AUDIT TABLE
CREATE TABLE item_history (
    history_id SERIAL PRIMARY KEY,
    item_id INTEGER NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    old_status VARCHAR(50),
    new_status VARCHAR(50),
    change_description TEXT,
    changed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Now, create the advanced DBMS features
-- 1. Trigger Function and Trigger
CREATE OR REPLACE FUNCTION log_item_status_change()
RETURNS TRIGGER AS $$
BEGIN
    IF OLD.status IS DISTINCT FROM NEW.status THEN
        INSERT INTO item_history (item_id, old_status, new_status, change_description)
        VALUES (NEW.id, OLD.status, NEW.status, 'Item status updated from ''' || OLD.status || ''' to ''' || NEW.status || '''');
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER item_status_update_trigger
AFTER UPDATE ON items
FOR EACH ROW
EXECUTE FUNCTION log_item_status_change();

-- 2. Stored Procedure
CREATE OR REPLACE PROCEDURE approve_claim(p_claim_id INTEGER, p_item_id INTEGER)
LANGUAGE plpgsql AS $$
BEGIN
    UPDATE items SET status = 'claimed' WHERE id = p_item_id;
    UPDATE claims SET status = 'approved' WHERE id = p_claim_id;
    UPDATE claims SET status = 'rejected' WHERE item_id = p_item_id AND id != p_claim_id AND status = 'pending';
END;
$$;

DROP FUNCTION IF EXISTS generate_items_report;

-- Create the new function that returns a TABLE of data
CREATE OR REPLACE FUNCTION generate_items_report_json(p_days INTEGER)
RETURNS TABLE (
    item_name TEXT,
    category TEXT,
    location_found TEXT,
    found_date DATE,
    full_name TEXT
) AS $$
BEGIN
    -- RETURN QUERY is used to return the results of a SELECT statement
    RETURN QUERY
    SELECT 
        i.item_name::TEXT, 
        COALESCE(i.category, 'N/A')::TEXT,
        i.location_found::TEXT, 
        i.found_date, 
        COALESCE(u.full_name, 'N/A')::TEXT
    FROM items i
    LEFT JOIN users u ON i.user_id = u.user_id
    WHERE i.created_at >= NOW() - (p_days || ' days')::interval
    ORDER BY i.created_at DESC;
END;
$$ LANGUAGE plpgsql;