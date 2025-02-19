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
VALUES ('Next-Gen Renewable Grid', 
'Designing and implementing a scalable, AI-optimized energy grid that efficiently integrates solar, wind, and hydroelectric power sources to reduce dependency on fossil fuels.', 
'2026-06-15 00:00:00', 22, 'Collecting weights');

INSERT INTO "projects" ("name", "description", "deadline_date", "owner_fk", "status") 
VALUES ('Smart Agriculture System', 
'Developing an IoT-based precision farming system that monitors soil conditions, automates irrigation, and uses machine learning to optimize crop yields while minimizing water usage.', 
'2025-10-20 00:00:00', 23, 'Awaiting start');

INSERT INTO "projects" ("name", "description", "deadline_date", "owner_fk", "status") 
VALUES ('Autonomous Public Transport', 
'Creating an AI-powered, fully autonomous public transport network that reduces urban congestion, optimizes routes in real-time, and integrates with smart city infrastructure.', 
'2027-01-12 00:00:00', 21, 'Voting');

INSERT INTO "projects" ("name", "description", "deadline_date", "owner_fk", "status") 
VALUES ('AI-Based Fraud Detection', 
'Implementing a machine learning-powered fraud detection system for financial institutions, using behavioral analysis and anomaly detection to identify suspicious transactions in real-time.', 
'2025-12-05 00:00:00', 25, 'Collecting weights');

INSERT INTO "projects" ("name", "description", "deadline_date", "owner_fk", "status") 
VALUES ('Next-Gen Cybersecurity Framework', 
'Developing a zero-trust cybersecurity framework that enhances network security by leveraging behavioral analytics, biometric authentication, and AI-driven threat detection.', 
'2026-04-18 00:00:00', 27, 'Awaiting start');

INSERT INTO "projects" ("name", "description", "deadline_date", "owner_fk", "status") 
VALUES ('Space-Based Solar Power', 
'Researching and designing an orbital solar power system that collects energy in space and transmits it to Earth using microwave beams, ensuring a continuous renewable energy supply.', 
'2028-09-30 00:00:00', 26, 'Voting');

INSERT INTO "projects" ("name", "description", "deadline_date", "owner_fk", "status") 
VALUES ('AI-Powered Disaster Prediction', 
'Developing an AI-driven system that analyzes satellite data, climate patterns, and geological activity to predict natural disasters such as earthquakes, hurricanes, and wildfires.', 
'2027-07-05 00:00:00', 22, 'Ended');

INSERT INTO "projects" ("name", "description", "deadline_date", "owner_fk", "status") 
VALUES ('Quantum Computing for Finance', 
'Exploring the application of quantum computing in financial modeling, risk assessment, and portfolio optimization to drastically improve computational efficiency.', 
'2026-11-22 00:00:00', 23, 'Cancelled');

INSERT INTO "projects" ("name", "description", "deadline_date", "owner_fk", "status") 
VALUES ('Blockchain Identity Verification', 
'Building a decentralized identity verification platform using blockchain technology to provide secure and tamper-proof digital identities for individuals and organizations.', 
'2025-08-14 00:00:00', 24, 'Collecting weights');

INSERT INTO "projects" ("name", "description", "deadline_date", "owner_fk", "status") 
VALUES ('Neural Interface Research', 
'Advancing brain-computer interface technology to enable direct communication between the human brain and computers, with applications in medicine, accessibility, and human augmentation.', 
'2027-03-10 00:00:00', 28, 'Awaiting start');

INSERT INTO "projects" ("name", "description", "deadline_date", "owner_fk", "status") 
VALUES ('AI-Driven Personalized Education', 
'Developing an adaptive learning platform powered by artificial intelligence to tailor educational content based on student progress, learning style, and comprehension levels.', 
'2026-08-30 00:00:00', 27, 'Collecting weights');

INSERT INTO "projects" ("name", "description", "deadline_date", "owner_fk", "status") 
VALUES ('Decentralized Cloud Storage', 
'Building a blockchain-powered cloud storage network that ensures data privacy, security, and redundancy by distributing encrypted files across multiple decentralized nodes.', 
'2025-12-15 00:00:00', 25, 'Awaiting start');

INSERT INTO "projects" ("name", "description", "deadline_date", "owner_fk", "status") 
VALUES ('Autonomous Drone Delivery System', 
'Designing a fully autonomous drone delivery network that optimizes package logistics, enhances last-mile delivery efficiency, and reduces urban traffic congestion.', 
'2027-05-10 00:00:00', 24, 'Voting');

INSERT INTO "projects" ("name", "description", "deadline_date", "owner_fk", "status") 
VALUES ('Bioengineered Sustainable Food', 
'Researching lab-grown meat and plant-based alternatives using advanced biotechnology to create sustainable, ethical, and highly nutritious food options for the future.', 
'2028-01-25 00:00:00', 23, 'Ended');

INSERT INTO "projects" ("name", "description", "deadline_date", "owner_fk", "status") 
VALUES ('AI-Powered Mental Health Assistant', 
'Developing a virtual mental health assistant that uses natural language processing and sentiment analysis to provide emotional support, therapy recommendations, and crisis intervention.', 
'2026-09-12 00:00:00', 25, 'Cancelled');

