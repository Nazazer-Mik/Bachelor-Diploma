INSERT INTO "organizations" ("name", "domain") VALUES ('test-org', 'mytests.com');
INSERT INTO "organizations" ("name", "domain") VALUES ('Parsnip Original', 'parsnip.com');
INSERT INTO "organizations" ("name", "domain") VALUES ('Tree Cutters', 'treecutters.com');

INSERT INTO "credentials" ("email", "password") VALUES ('naz@gmail.com', 'strong');
INSERT INTO "credentials" ("email", "password") VALUES ('carpet@gmail.com', 'strong2');

INSERT INTO "users" ("first_name", "last_name", "email_fk", "role", "organization_fk") VALUES ('naz', 'mik', 'naz@gmail.com', 'technician', 1);
INSERT INTO "users" ("first_name", "last_name", "email_fk", "role", "organization_fk") VALUES ('car', 'pet', 'carpet@gmail.com', 'manager', 1);

INSERT INTO "projects" ("name", "description", "deadline_date", "owner_fk", "status") 
VALUES ('Project over river Nile', 'Whatever happens there I dont know.', '2025-03-19 00:00:00', 4, 'New');

INSERT INTO "projects" ("name", "description", "deadline_date", "owner_fk", "status") 
VALUES ('Very important project lorem ipsum', 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.', '2026-10-01 00:00:00', 1, 'Waiting for participants');