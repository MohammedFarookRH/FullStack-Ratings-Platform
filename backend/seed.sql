USE ratings_db;
INSERT INTO users (name,email,password,address,role) VALUES
(
  'Test Normal User 1234567890',
  'user1@example.com',
  '$2a$10$PjOFe4f1q6vMYALd5tRkBux2bEuF6tzQOBE0Y36Y3nru2GTxkYma6', -- User@1234
  'Chennai',
  'user'
);

INSERT INTO users (name,email,password,address,role) VALUES
(
  'Super Administrator Account 0001',
  'admin@example.com',
  '$2a$10$PjOFe4f1q6vMYALd5tRkBux2bEuF6tzQOBE0Y36Y3nru2GTxkYma6', -- User@1234
  'HQ',
  'admin'
);

INSERT INTO users (name,email,password,address,role) VALUES
(
  'Test Store Owner User 12345678',
  'owner@example.com',
  '$2a$10$PjOFe4f1q6vMYALd5tRkBux2bEuF6tzQOBE0Y36Y3nru2GTxkYma6', -- User@1234
  'Coimbatore',
  'store_owner'
);
INSERT INTO stores (name,email,address,owner_id) VALUES
(
  'Farook Super Store',
  'store@example.com',
  'Coimbatore, TN',
  (SELECT id FROM users WHERE email='owner@example.com')
);
