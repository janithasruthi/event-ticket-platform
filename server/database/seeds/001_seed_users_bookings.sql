
-- EventHub MySQL Seed Script
-- Sample users and bookings

USE eventhub_mysql;

-- Insert sample users only if they don't already exist
INSERT INTO Users (name, email, password, role)
VALUES
(
    'Arun Kumar',
    'arun@example.com',
    '$2b$10$7hMIrRtPCg08BHuecRH2YewJRNIAFhhd01a5XPhemZ11jJ7pZfCeG',
    'user'
),
(
    'Admin User',
    'admin@example.com',
    '$2b$10$cwm9UP32RFcF3nScXaVRJu53syfLKWj03eu1PDEOpEWGB2XHV1kXq',
    'admin'
)
ON DUPLICATE KEY UPDATE
    email = VALUES(email);

-- Insert sample bookings only for existing users
INSERT INTO Bookings
(user_id, event_id, quantity, total_amount, status)
SELECT id, 'EVENT001', 2, 998.00, 'confirmed'
FROM Users
WHERE email = 'arun@example.com'
AND NOT EXISTS (
    SELECT 1 FROM Bookings
    WHERE event_id = 'EVENT001'
);

INSERT INTO Bookings
(user_id, event_id, quantity, total_amount, status)
SELECT id, 'EVENT002', 1, 799.00, 'pending'
FROM Users
WHERE email = 'admin@example.com'
AND NOT EXISTS (
    SELECT 1 FROM Bookings
    WHERE event_id = 'EVENT002'
);

-- Verify users without exposing password hashes
SELECT id, name, email, role FROM Users;

-- Verify bookings
SELECT id, user_id, event_id, quantity, total_amount, status
FROM Bookings;
