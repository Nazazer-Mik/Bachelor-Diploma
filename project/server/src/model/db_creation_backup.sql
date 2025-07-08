--
-- PostgreSQL database dump
--

-- Dumped from database version 17.2
-- Dumped by pg_dump version 17.2

-- Started on 2025-07-08 22:14:34 UTC

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- TOC entry 4 (class 2615 OID 2200)
-- Name: public; Type: SCHEMA; Schema: -; Owner: pg_database_owner
--

CREATE SCHEMA public;


ALTER SCHEMA public OWNER TO pg_database_owner;

--
-- TOC entry 3509 (class 0 OID 0)
-- Dependencies: 4
-- Name: SCHEMA public; Type: COMMENT; Schema: -; Owner: pg_database_owner
--

COMMENT ON SCHEMA public IS 'standard public schema';


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 219 (class 1259 OID 24614)
-- Name: credentials; Type: TABLE; Schema: public; Owner: myuser
--

CREATE TABLE public.credentials (
    email character varying(255) NOT NULL,
    password character varying(255) NOT NULL,
    refresh_token text,
    active boolean DEFAULT false,
    activation_link text,
    approved boolean DEFAULT false
);


ALTER TABLE public.credentials OWNER TO myuser;

--
-- TOC entry 224 (class 1259 OID 24650)
-- Name: group_members; Type: TABLE; Schema: public; Owner: myuser
--

CREATE TABLE public.group_members (
    group_id_fk bigint NOT NULL,
    user_id_fk bigint NOT NULL,
    is_owner boolean DEFAULT false NOT NULL
);


ALTER TABLE public.group_members OWNER TO myuser;

--
-- TOC entry 221 (class 1259 OID 24622)
-- Name: groups; Type: TABLE; Schema: public; Owner: myuser
--

CREATE TABLE public.groups (
    id bigint NOT NULL,
    name character varying(255) NOT NULL,
    description text,
    last_modified timestamp with time zone DEFAULT now() NOT NULL,
    organization_fk bigint NOT NULL
);


ALTER TABLE public.groups OWNER TO myuser;

--
-- TOC entry 220 (class 1259 OID 24621)
-- Name: groups_id_seq; Type: SEQUENCE; Schema: public; Owner: myuser
--

CREATE SEQUENCE public.groups_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.groups_id_seq OWNER TO myuser;

--
-- TOC entry 3513 (class 0 OID 0)
-- Dependencies: 220
-- Name: groups_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: myuser
--

ALTER SEQUENCE public.groups_id_seq OWNED BY public.groups.id;


--
-- TOC entry 232 (class 1259 OID 24744)
-- Name: logs; Type: TABLE; Schema: public; Owner: myuser
--

CREATE TABLE public.logs (
    id bigint NOT NULL,
    user_id_fk bigint NOT NULL,
    action character varying(255) NOT NULL,
    "time" timestamp(0) with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.logs OWNER TO myuser;

--
-- TOC entry 231 (class 1259 OID 24743)
-- Name: logs_id_seq; Type: SEQUENCE; Schema: public; Owner: myuser
--

CREATE SEQUENCE public.logs_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.logs_id_seq OWNER TO myuser;

--
-- TOC entry 3516 (class 0 OID 0)
-- Dependencies: 231
-- Name: logs_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: myuser
--

ALTER SEQUENCE public.logs_id_seq OWNED BY public.logs.id;


--
-- TOC entry 218 (class 1259 OID 24606)
-- Name: organizations; Type: TABLE; Schema: public; Owner: myuser
--

CREATE TABLE public.organizations (
    id bigint NOT NULL,
    name character varying(255) NOT NULL,
    domain character varying(255) NOT NULL
);


ALTER TABLE public.organizations OWNER TO myuser;

--
-- TOC entry 217 (class 1259 OID 24605)
-- Name: organizations_id_seq; Type: SEQUENCE; Schema: public; Owner: myuser
--

CREATE SEQUENCE public.organizations_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.organizations_id_seq OWNER TO myuser;

--
-- TOC entry 3518 (class 0 OID 0)
-- Dependencies: 217
-- Name: organizations_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: myuser
--

ALTER SEQUENCE public.organizations_id_seq OWNED BY public.organizations.id;


--
-- TOC entry 229 (class 1259 OID 24700)
-- Name: project_options; Type: TABLE; Schema: public; Owner: myuser
--

CREATE TABLE public.project_options (
    project_id_fk bigint NOT NULL,
    id bigint NOT NULL,
    title character varying(255) NOT NULL,
    description text
);


ALTER TABLE public.project_options OWNER TO myuser;

--
-- TOC entry 228 (class 1259 OID 24699)
-- Name: project_options_id_seq; Type: SEQUENCE; Schema: public; Owner: myuser
--

CREATE SEQUENCE public.project_options_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.project_options_id_seq OWNER TO myuser;

--
-- TOC entry 3520 (class 0 OID 0)
-- Dependencies: 228
-- Name: project_options_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: myuser
--

ALTER SEQUENCE public.project_options_id_seq OWNED BY public.project_options.id;


--
-- TOC entry 227 (class 1259 OID 24684)
-- Name: project_participants; Type: TABLE; Schema: public; Owner: myuser
--

CREATE TABLE public.project_participants (
    project_id_fk bigint NOT NULL,
    user_id_fk bigint NOT NULL,
    weight smallint NOT NULL,
    weights_submitted boolean DEFAULT false NOT NULL,
    votes_submitted boolean DEFAULT false NOT NULL
);


ALTER TABLE public.project_participants OWNER TO myuser;

--
-- TOC entry 226 (class 1259 OID 24667)
-- Name: projects; Type: TABLE; Schema: public; Owner: myuser
--

CREATE TABLE public.projects (
    id bigint NOT NULL,
    name character varying(255) NOT NULL,
    description text NOT NULL,
    creation_date timestamp(0) with time zone DEFAULT now() NOT NULL,
    deadline_date timestamp(0) with time zone NOT NULL,
    owner_fk bigint NOT NULL,
    anonymous boolean DEFAULT false NOT NULL,
    status character varying(255) NOT NULL,
    start_date timestamp(0) with time zone NOT NULL
);


ALTER TABLE public.projects OWNER TO myuser;

--
-- TOC entry 225 (class 1259 OID 24666)
-- Name: projects_id_seq; Type: SEQUENCE; Schema: public; Owner: myuser
--

CREATE SEQUENCE public.projects_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.projects_id_seq OWNER TO myuser;

--
-- TOC entry 3524 (class 0 OID 0)
-- Dependencies: 225
-- Name: projects_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: myuser
--

ALTER SEQUENCE public.projects_id_seq OWNED BY public.projects.id;


--
-- TOC entry 223 (class 1259 OID 24631)
-- Name: users; Type: TABLE; Schema: public; Owner: myuser
--

CREATE TABLE public.users (
    id bigint NOT NULL,
    first_name character varying(255) NOT NULL,
    last_name character varying(255) NOT NULL,
    email_fk character varying(255) NOT NULL,
    role character varying(255) NOT NULL,
    organization_fk bigint NOT NULL,
    created timestamp(0) with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.users OWNER TO myuser;

--
-- TOC entry 222 (class 1259 OID 24630)
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: myuser
--

CREATE SEQUENCE public.users_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.users_id_seq OWNER TO myuser;

--
-- TOC entry 3527 (class 0 OID 0)
-- Dependencies: 222
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: myuser
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- TOC entry 233 (class 1259 OID 41172)
-- Name: users_weights; Type: TABLE; Schema: public; Owner: myuser
--

CREATE TABLE public.users_weights (
    user_id_fk bigint NOT NULL,
    voter_id_fk bigint NOT NULL,
    project_id_fk bigint NOT NULL,
    weight_from_voter smallint NOT NULL
);


ALTER TABLE public.users_weights OWNER TO myuser;

--
-- TOC entry 230 (class 1259 OID 24713)
-- Name: votes; Type: TABLE; Schema: public; Owner: myuser
--

CREATE TABLE public.votes (
    user_id_fk bigint NOT NULL,
    option_id_fk bigint NOT NULL,
    score smallint NOT NULL
);


ALTER TABLE public.votes OWNER TO myuser;

--
-- TOC entry 3305 (class 2604 OID 24625)
-- Name: groups id; Type: DEFAULT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.groups ALTER COLUMN id SET DEFAULT nextval('public.groups_id_seq'::regclass);


--
-- TOC entry 3316 (class 2604 OID 24747)
-- Name: logs id; Type: DEFAULT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.logs ALTER COLUMN id SET DEFAULT nextval('public.logs_id_seq'::regclass);


--
-- TOC entry 3302 (class 2604 OID 24609)
-- Name: organizations id; Type: DEFAULT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.organizations ALTER COLUMN id SET DEFAULT nextval('public.organizations_id_seq'::regclass);


--
-- TOC entry 3315 (class 2604 OID 24703)
-- Name: project_options id; Type: DEFAULT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.project_options ALTER COLUMN id SET DEFAULT nextval('public.project_options_id_seq'::regclass);


--
-- TOC entry 3310 (class 2604 OID 24670)
-- Name: projects id; Type: DEFAULT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.projects ALTER COLUMN id SET DEFAULT nextval('public.projects_id_seq'::regclass);


--
-- TOC entry 3307 (class 2604 OID 24634)
-- Name: users id; Type: DEFAULT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- TOC entry 3321 (class 2606 OID 24620)
-- Name: credentials credentials_pkey; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.credentials
    ADD CONSTRAINT credentials_pkey PRIMARY KEY (email);


--
-- TOC entry 3329 (class 2606 OID 24655)
-- Name: group_members group_members_pkey; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.group_members
    ADD CONSTRAINT group_members_pkey PRIMARY KEY (group_id_fk, user_id_fk);


--
-- TOC entry 3323 (class 2606 OID 24629)
-- Name: groups groups_name_unique; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.groups
    ADD CONSTRAINT groups_name_unique UNIQUE (name);


--
-- TOC entry 3325 (class 2606 OID 24627)
-- Name: groups groups_pkey; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.groups
    ADD CONSTRAINT groups_pkey PRIMARY KEY (id);


--
-- TOC entry 3341 (class 2606 OID 24749)
-- Name: logs logs_pkey; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.logs
    ADD CONSTRAINT logs_pkey PRIMARY KEY (id);


--
-- TOC entry 3319 (class 2606 OID 24613)
-- Name: organizations organizations_pkey; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.organizations
    ADD CONSTRAINT organizations_pkey PRIMARY KEY (id);


--
-- TOC entry 3337 (class 2606 OID 24707)
-- Name: project_options project_options_pkey; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.project_options
    ADD CONSTRAINT project_options_pkey PRIMARY KEY (id);


--
-- TOC entry 3335 (class 2606 OID 24688)
-- Name: project_participants project_participants_pkey; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.project_participants
    ADD CONSTRAINT project_participants_pkey PRIMARY KEY (project_id_fk, user_id_fk);


--
-- TOC entry 3331 (class 2606 OID 24683)
-- Name: projects projects_name_unique; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.projects
    ADD CONSTRAINT projects_name_unique UNIQUE (name);


--
-- TOC entry 3333 (class 2606 OID 24675)
-- Name: projects projects_pkey; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.projects
    ADD CONSTRAINT projects_pkey PRIMARY KEY (id);


--
-- TOC entry 3327 (class 2606 OID 24638)
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- TOC entry 3343 (class 2606 OID 41176)
-- Name: users_weights users_weights_pkey; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.users_weights
    ADD CONSTRAINT users_weights_pkey PRIMARY KEY (user_id_fk, voter_id_fk, project_id_fk);


--
-- TOC entry 3339 (class 2606 OID 24717)
-- Name: votes votes_pkey; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.votes
    ADD CONSTRAINT votes_pkey PRIMARY KEY (user_id_fk, option_id_fk);


--
-- TOC entry 3347 (class 2606 OID 41155)
-- Name: group_members group_members_group_id_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.group_members
    ADD CONSTRAINT group_members_group_id_fk_fkey FOREIGN KEY (group_id_fk) REFERENCES public.groups(id) ON DELETE CASCADE;


--
-- TOC entry 3348 (class 2606 OID 41160)
-- Name: group_members group_members_user_id_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.group_members
    ADD CONSTRAINT group_members_user_id_fk_fkey FOREIGN KEY (user_id_fk) REFERENCES public.users(id);


--
-- TOC entry 3344 (class 2606 OID 41195)
-- Name: groups groups_organization_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.groups
    ADD CONSTRAINT groups_organization_fk_fkey FOREIGN KEY (organization_fk) REFERENCES public.organizations(id);


--
-- TOC entry 3355 (class 2606 OID 24750)
-- Name: logs logs_user_id_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.logs
    ADD CONSTRAINT logs_user_id_fk_fkey FOREIGN KEY (user_id_fk) REFERENCES public.users(id);


--
-- TOC entry 3352 (class 2606 OID 24708)
-- Name: project_options project_options_project_id_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.project_options
    ADD CONSTRAINT project_options_project_id_fk_fkey FOREIGN KEY (project_id_fk) REFERENCES public.projects(id);


--
-- TOC entry 3350 (class 2606 OID 41167)
-- Name: project_participants project_participants_project_id_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.project_participants
    ADD CONSTRAINT project_participants_project_id_fk_fkey FOREIGN KEY (project_id_fk) REFERENCES public.projects(id) ON DELETE CASCADE;


--
-- TOC entry 3351 (class 2606 OID 24694)
-- Name: project_participants project_participants_user_id_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.project_participants
    ADD CONSTRAINT project_participants_user_id_fk_fkey FOREIGN KEY (user_id_fk) REFERENCES public.users(id);


--
-- TOC entry 3349 (class 2606 OID 24676)
-- Name: projects projects_owner_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.projects
    ADD CONSTRAINT projects_owner_fk_fkey FOREIGN KEY (owner_fk) REFERENCES public.users(id);


--
-- TOC entry 3345 (class 2606 OID 24760)
-- Name: users users_email_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_fk_fkey FOREIGN KEY (email_fk) REFERENCES public.credentials(email) ON UPDATE CASCADE;


--
-- TOC entry 3346 (class 2606 OID 24644)
-- Name: users users_organization_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_organization_fk_fkey FOREIGN KEY (organization_fk) REFERENCES public.organizations(id);


--
-- TOC entry 3356 (class 2606 OID 41187)
-- Name: users_weights users_weights_project_id_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.users_weights
    ADD CONSTRAINT users_weights_project_id_fk_fkey FOREIGN KEY (project_id_fk) REFERENCES public.projects(id);


--
-- TOC entry 3357 (class 2606 OID 41177)
-- Name: users_weights users_weights_user_id_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.users_weights
    ADD CONSTRAINT users_weights_user_id_fk_fkey FOREIGN KEY (user_id_fk) REFERENCES public.users(id);


--
-- TOC entry 3358 (class 2606 OID 41182)
-- Name: users_weights users_weights_voter_id_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.users_weights
    ADD CONSTRAINT users_weights_voter_id_fk_fkey FOREIGN KEY (voter_id_fk) REFERENCES public.users(id);


--
-- TOC entry 3353 (class 2606 OID 24723)
-- Name: votes votes_option_id_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.votes
    ADD CONSTRAINT votes_option_id_fk_fkey FOREIGN KEY (option_id_fk) REFERENCES public.project_options(id);


--
-- TOC entry 3354 (class 2606 OID 24718)
-- Name: votes votes_user_id_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.votes
    ADD CONSTRAINT votes_user_id_fk_fkey FOREIGN KEY (user_id_fk) REFERENCES public.users(id);


--
-- TOC entry 3510 (class 0 OID 0)
-- Dependencies: 219
-- Name: TABLE credentials; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.credentials TO server_access WITH GRANT OPTION;


--
-- TOC entry 3511 (class 0 OID 0)
-- Dependencies: 224
-- Name: TABLE group_members; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.group_members TO server_access WITH GRANT OPTION;


--
-- TOC entry 3512 (class 0 OID 0)
-- Dependencies: 221
-- Name: TABLE groups; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.groups TO server_access WITH GRANT OPTION;


--
-- TOC entry 3514 (class 0 OID 0)
-- Dependencies: 220
-- Name: SEQUENCE groups_id_seq; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,USAGE ON SEQUENCE public.groups_id_seq TO server_access;


--
-- TOC entry 3515 (class 0 OID 0)
-- Dependencies: 232
-- Name: TABLE logs; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.logs TO server_access WITH GRANT OPTION;


--
-- TOC entry 3517 (class 0 OID 0)
-- Dependencies: 218
-- Name: TABLE organizations; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.organizations TO server_access WITH GRANT OPTION;


--
-- TOC entry 3519 (class 0 OID 0)
-- Dependencies: 229
-- Name: TABLE project_options; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.project_options TO server_access WITH GRANT OPTION;


--
-- TOC entry 3521 (class 0 OID 0)
-- Dependencies: 228
-- Name: SEQUENCE project_options_id_seq; Type: ACL; Schema: public; Owner: myuser
--

GRANT USAGE,UPDATE ON SEQUENCE public.project_options_id_seq TO server_access;


--
-- TOC entry 3522 (class 0 OID 0)
-- Dependencies: 227
-- Name: TABLE project_participants; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.project_participants TO server_access WITH GRANT OPTION;


--
-- TOC entry 3523 (class 0 OID 0)
-- Dependencies: 226
-- Name: TABLE projects; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.projects TO server_access WITH GRANT OPTION;


--
-- TOC entry 3525 (class 0 OID 0)
-- Dependencies: 225
-- Name: SEQUENCE projects_id_seq; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,USAGE ON SEQUENCE public.projects_id_seq TO server_access;


--
-- TOC entry 3526 (class 0 OID 0)
-- Dependencies: 223
-- Name: TABLE users; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.users TO server_access WITH GRANT OPTION;


--
-- TOC entry 3528 (class 0 OID 0)
-- Dependencies: 222
-- Name: SEQUENCE users_id_seq; Type: ACL; Schema: public; Owner: myuser
--

GRANT ALL ON SEQUENCE public.users_id_seq TO server_access;


--
-- TOC entry 3529 (class 0 OID 0)
-- Dependencies: 233
-- Name: TABLE users_weights; Type: ACL; Schema: public; Owner: myuser
--

GRANT TRIGGER,TRUNCATE,MAINTAIN ON TABLE public.users_weights TO server_access;
GRANT SELECT,INSERT,REFERENCES,DELETE,UPDATE ON TABLE public.users_weights TO server_access WITH GRANT OPTION;


--
-- TOC entry 3530 (class 0 OID 0)
-- Dependencies: 230
-- Name: TABLE votes; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.votes TO server_access WITH GRANT OPTION;


-- Completed on 2025-07-08 22:14:34 UTC

--
-- PostgreSQL database dump complete
--

