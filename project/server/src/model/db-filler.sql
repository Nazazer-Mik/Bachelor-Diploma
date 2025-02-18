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
VALUES ('Project over river Nile', 'Whatever happens there I dont know.', '2025-03-19 00:00:00', 4, 'New');

INSERT INTO "projects" ("name", "description", "deadline_date", "owner_fk", "status") 
VALUES ('Very important project lorem ipsum', 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.', '2026-10-01 00:00:00', 1, 'Waiting for participants');