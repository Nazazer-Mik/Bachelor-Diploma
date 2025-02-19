INSERT INTO "organizations" ("name", "domain") VALUES ('test-org', 'mytests.com');
INSERT INTO "organizations" ("name", "domain") VALUES ('Parsnip Original', 'parsnip.com');
INSERT INTO "organizations" ("name", "domain") VALUES ('Tree Cutters', 'treecutters.com');

INSERT INTO "credentials" ("email", "password") VALUES 
('emily.davis@example.com', 'Pass123!$'),
('frank.miller@example.com', 'Strong456&@'),
('grace.wilson@example.com', 'SecurePass789#'),
('henry.moore@example.com', 'PassKeyABC1*'),
('isabella.taylor@example.com', 'Something4%Pass'),
('jack.anderson@example.com', 'UltraSecure!Pass5'),
('karen.white@example.com', 'AdminPass99#'),
('leo.martin@example.com', 'HRManager78$'),
('maria.thompson@example.com', 'SalesForce%Pass'),
('nathan.lee@example.com', 'RandomString_99@');

INSERT INTO "users" ("first_name", "last_name", "email_fk", "role", "organization_fk") VALUES
('Emily', 'Davis', 'emily.davis@example.com', 'Data Analyst', 1),
('Frank', 'Miller', 'frank.miller@example.com', 'Software Developer', 1),
('Grace', 'Wilson', 'grace.wilson@example.com', 'Project Manager', 2),
('Henry', 'Moore', 'henry.moore@example.com', 'Cybersecurity Specialist', 3),
('Isabella', 'Taylor', 'isabella.taylor@example.com', 'Network Administrator', 2),
('Jack', 'Anderson', 'jack.anderson@example.com', 'Database Administrator', 3),
('Karen', 'White', 'karen.white@example.com', 'IT Director', 1),
('Leo', 'Martin', 'leo.martin@example.com', 'HR Manager', 2),
('Maria', 'Thompson', 'maria.thompson@example.com', 'Sales Consultant', 3),
('Nathan', 'Lee', 'nathan.lee@example.com', 'Marketing Strategist', 1);

INSERT INTO "groups" ("name") VALUES 
('West Sussex General'),
('Higher Management'),
('Legal Team');



INSERT INTO "projects" ("name", "description", "deadline_date", "owner_fk", "status") 
VALUES ('Bridge Expansion Initiative', 'Extending the main bridge for better traffic flow.', '2025-06-10 00:00:00', 18, 'New');

INSERT INTO "projects" ("name", "description", "deadline_date", "owner_fk", "status") 
VALUES ('City Park Revitalization', 'Renovation and expansion of the central city park.', '2025-07-25 00:00:00', 19, 'New');

INSERT INTO "projects" ("name", "description", "deadline_date", "owner_fk", "status") 
VALUES ('Underground Metro Project', 'Developing a new underground metro line.', '2025-09-30 00:00:00', 20, 'New');

INSERT INTO "projects" ("name", "description", "deadline_date", "owner_fk", "status") 
VALUES ('Smart Traffic System', 'Implementing AI-powered traffic management solutions.', '2025-12-15 00:00:00', 21, 'New');

INSERT INTO "projects" ("name", "description", "deadline_date", "owner_fk", "status") 
VALUES ('Renewable Energy Initiative', 'Developing a solar and wind energy farm.', '2026-02-28 00:00:00', 22, 'New');

