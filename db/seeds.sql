INSERT INTO users (username, email, balance) VALUES 
('testuser', 'test@example.com', 1000.00),
('john', 'john@example.com', 2500.50)
ON CONFLICT (username) DO NOTHING;

INSERT INTO products (name, description, price, stock) VALUES
('AK-47 | Aquamarine Revenge', 'AK-47 | Aquamarine Revenge (Battle-Scarred)', 45.50, 50),
('★ Stiletto Knife | Stained', '★ Stiletto Knife | Stained (Well-Worn)', 132.75, 75),
('★ M9 Bayonet | Fade', '★ M9 Bayonet | Fade (Factory New)', 299.99, 10)
ON CONFLICT (name) DO NOTHING;
