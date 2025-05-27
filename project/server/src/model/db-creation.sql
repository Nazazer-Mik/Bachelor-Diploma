CREATE TABLE "organizations" (
	"id" BIGSERIAL PRIMARY KEY NOT NULL,
	"name" VARCHAR(255) NOT NULL,
	"domain" VARCHAR(255) NOT NULL
);


CREATE TABLE "credentials" (
	"email" VARCHAR(255) PRIMARY KEY NOT NULL,
	"password" VARCHAR(255) NOT NULL,
	"refresh_token" TEXT,
	"activationLink" TEXT,
	"active" BOOLEAN DEFAULT "false"
	"approved" BOOLEAN DEFAULT "false"
);


CREATE TABLE "groups" (
	"id" BIGSERIAL PRIMARY KEY NOT NULL,
	"name" VARCHAR(255) NOT NULL,
	"description" VARCHAR(255) NOT NULL,
	"last_modified" TIMESTAMPTZ NOT NULL,
	"organization_fk" BIGINT NOT NULL,
);

ALTER TABLE "groups"
ADD CONSTRAINT "groups_name_unique" UNIQUE ("name");


CREATE TABLE "users" (
	"id" BIGSERIAL PRIMARY KEY NOT NULL,
	"first_name" VARCHAR(255) NOT NULL,
	"last_name" VARCHAR(255) NOT NULL,
	"email_fk" VARCHAR(255) NOT NULL REFERENCES credentials(email) ON UPDATE CASCADE,
	"role" VARCHAR(255) NOT NULL,
	"organization_fk" BIGINT NOT NULL REFERENCES organizations(id),
	"created" TIMESTAMP(0) WITH TIME ZONE NOT NULL
);

ALTER TABLE "users" ALTER COLUMN "created" SET DEFAULT NOW();


CREATE TABLE "group_members" (
	"group_id_fk" BIGINT NOT NULL REFERENCES groups(id),
	"user_id_fk" BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
	"is_owner" BOOLEAN NOT NULL DEFAULT '0',
    PRIMARY KEY("group_id_fk", "user_id_fk")
);


CREATE TABLE "projects" (
	"id" BIGSERIAL PRIMARY KEY NOT NULL,
	"name" VARCHAR(255) NOT NULL,
	"description" TEXT NOT NULL,
	"creation_date" TIMESTAMP(0) WITH TIME ZONE NOT NULL,
	"start_date" TIMESTAMP(0) WITH TIME ZONE NOT NULL,
	"deadline_date" TIMESTAMP(0) WITH TIME ZONE NOT NULL,
	"owner_fk" BIGINT NOT NULL REFERENCES users(id),
	"anonymous" BOOLEAN NOT NULL DEFAULT '0',
	"status" VARCHAR(255) NOT NULL
);

ALTER TABLE "projects" ALTER COLUMN "creation_date" SET DEFAULT NOW();

ALTER TABLE "projects"
ADD CONSTRAINT "projects_name_unique" UNIQUE ("name");


CREATE TABLE "project_participants" (
	"project_id_fk" BIGINT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
	"user_id_fk" BIGINT NOT NULL REFERENCES users(id),
    "weight" SMALLINT NOT NULL,
	"weights_submitted" BOOLEAN NOT NULL DEFAULT FALSE,
	"votes_submitted" BOOLEAN NOT NULL DEFAULT FALSE,
    PRIMARY KEY("project_id_fk", "user_id_fk")
);


CREATE TABLE "project_options" (
	"project_id_fk" BIGINT NOT NULL REFERENCES projects(id),
	"id" BIGSERIAL PRIMARY KEY NOT NULL,
	"title" VARCHAR(255) NOT NULL,
	"description" TEXT NULL
);


CREATE TABLE "votes" (
	"user_id_fk" BIGINT NOT NULL REFERENCES users(id),
	"option_id_fk" BIGINT NOT NULL REFERENCES project_options(id),
	"score" SMALLINT NOT NULL,
    PRIMARY KEY("user_id_fk", "option_id_fk")
);


CREATE TABLE "logs" (
	"id" BIGSERIAL PRIMARY KEY NOT NULL,
	"user_id_fk" BIGINT NOT NULL REFERENCES users(id),
	"action" VARCHAR(255) NOT NULL,
	"time" TIMESTAMP(0) WITH TIME ZONE NOT NULL
);

CREATE TABLE users_weights (
    user_id_fk bigint NOT NULL,
    voter_id_fk bigint NOT NULL,
    project_id_fk bigint NOT NULL,
    weight_from_voter smallint NOT NULL,
    PRIMARY KEY (user_id_fk, voter_id_fk, project_id_fk),
    FOREIGN KEY (user_id_fk) REFERENCES users(id),
    FOREIGN KEY (voter_id_fk) REFERENCES users(id),
    FOREIGN KEY (project_id_fk) REFERENCES projects(id)
);

ALTER TABLE "logs" ALTER COLUMN "time" SET DEFAULT NOW();
GRANT ALL ON SEQUENCE users_id_seq TO server_access;