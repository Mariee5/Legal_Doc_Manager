// MongoDB initialization script
db = db.getSiblingDB('legalhelp_users');

// Create collections and indexes
db.createCollection('users');

// Create indexes for better performance
db.users.createIndex({ "email": 1 }, { unique: true });
db.users.createIndex({ "createdAt": 1 });

print('Database legalhelp_users initialized successfully');
