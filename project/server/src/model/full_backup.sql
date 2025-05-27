--
-- PostgreSQL database cluster dump
--

SET default_transaction_read_only = off;

SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;

--
-- Roles
--

CREATE ROLE myuser;
ALTER ROLE myuser WITH SUPERUSER INHERIT CREATEROLE CREATEDB LOGIN REPLICATION BYPASSRLS PASSWORD 'SCRAM-SHA-256$4096:otlIk7j7/EJgG4TNHaSppg==$+vN0t4SD0L2qn6JnmjRzu4dd1dwQIxlT3iti+QZw9cU=:XeGRiMtPXJvNDGm/7/OHwMlBhUqoK5ETx+rBLhS7BUo=';
CREATE ROLE server_access;
ALTER ROLE server_access WITH NOSUPERUSER INHERIT NOCREATEROLE NOCREATEDB LOGIN NOREPLICATION NOBYPASSRLS PASSWORD 'SCRAM-SHA-256$4096:FEmibwMaTdkuBP3IAEX1TQ==$gTmuU3p1WxoRvABVrNzMOMoO1i7DTYUXAPxtBJRl9qE=:ytgmoIRn3TjguDy86bDNSQC45CyaaB3tEPsplXLzcd8=';

--
-- User Configurations
--








--
-- Databases
--

--
-- Database "template1" dump
--

\connect template1

--
-- PostgreSQL database dump
--

-- Dumped from database version 17.2
-- Dumped by pg_dump version 17.2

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
-- PostgreSQL database dump complete
--

--
-- Database "mydatabase" dump
--

--
-- PostgreSQL database dump
--

-- Dumped from database version 17.2
-- Dumped by pg_dump version 17.2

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
-- Name: mydatabase; Type: DATABASE; Schema: -; Owner: myuser
--

CREATE DATABASE mydatabase WITH TEMPLATE = template0 ENCODING = 'UTF8' LOCALE_PROVIDER = libc LOCALE = 'en_US.utf8';


ALTER DATABASE mydatabase OWNER TO myuser;

\connect mydatabase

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
-- PostgreSQL database dump complete
--

--
-- Database "postgres" dump
--

\connect postgres

--
-- PostgreSQL database dump
--

-- Dumped from database version 17.2
-- Dumped by pg_dump version 17.2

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
-- PostgreSQL database dump complete
--

--
-- Database "takeavote" dump
--

--
-- PostgreSQL database dump
--

-- Dumped from database version 17.2
-- Dumped by pg_dump version 17.2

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
-- Name: takeavote; Type: DATABASE; Schema: -; Owner: myuser
--

CREATE DATABASE takeavote WITH TEMPLATE = template0 ENCODING = 'UTF8' LOCALE_PROVIDER = libc LOCALE = 'en_US.utf8';


ALTER DATABASE takeavote OWNER TO myuser;

\connect takeavote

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

SET default_tablespace = '';

SET default_table_access_method = heap;

--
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
-- Name: group_members; Type: TABLE; Schema: public; Owner: myuser
--

CREATE TABLE public.group_members (
    group_id_fk bigint NOT NULL,
    user_id_fk bigint NOT NULL,
    is_owner boolean DEFAULT false NOT NULL
);


ALTER TABLE public.group_members OWNER TO myuser;

--
-- Name: groups; Type: TABLE; Schema: public; Owner: myuser
--

CREATE TABLE public.groups (
    id bigint NOT NULL,
    name character varying(255) NOT NULL,
    description text,
    last_modified timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.groups OWNER TO myuser;

--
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
-- Name: groups_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: myuser
--

ALTER SEQUENCE public.groups_id_seq OWNED BY public.groups.id;


--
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
-- Name: logs_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: myuser
--

ALTER SEQUENCE public.logs_id_seq OWNED BY public.logs.id;


--
-- Name: organizations; Type: TABLE; Schema: public; Owner: myuser
--

CREATE TABLE public.organizations (
    id bigint NOT NULL,
    name character varying(255) NOT NULL,
    domain character varying(255) NOT NULL
);


ALTER TABLE public.organizations OWNER TO myuser;

--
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
-- Name: organizations_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: myuser
--

ALTER SEQUENCE public.organizations_id_seq OWNED BY public.organizations.id;


--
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
-- Name: project_options_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: myuser
--

ALTER SEQUENCE public.project_options_id_seq OWNED BY public.project_options.id;


--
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
-- Name: projects_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: myuser
--

ALTER SEQUENCE public.projects_id_seq OWNED BY public.projects.id;


--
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
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: myuser
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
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
-- Name: votes; Type: TABLE; Schema: public; Owner: myuser
--

CREATE TABLE public.votes (
    user_id_fk bigint NOT NULL,
    option_id_fk bigint NOT NULL,
    score smallint NOT NULL
);


ALTER TABLE public.votes OWNER TO myuser;

--
-- Name: groups id; Type: DEFAULT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.groups ALTER COLUMN id SET DEFAULT nextval('public.groups_id_seq'::regclass);


--
-- Name: logs id; Type: DEFAULT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.logs ALTER COLUMN id SET DEFAULT nextval('public.logs_id_seq'::regclass);


--
-- Name: organizations id; Type: DEFAULT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.organizations ALTER COLUMN id SET DEFAULT nextval('public.organizations_id_seq'::regclass);


--
-- Name: project_options id; Type: DEFAULT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.project_options ALTER COLUMN id SET DEFAULT nextval('public.project_options_id_seq'::regclass);


--
-- Name: projects id; Type: DEFAULT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.projects ALTER COLUMN id SET DEFAULT nextval('public.projects_id_seq'::regclass);


--
-- Name: users id; Type: DEFAULT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- Data for Name: credentials; Type: TABLE DATA; Schema: public; Owner: myuser
--

COPY public.credentials (email, password, refresh_token, active, activation_link, approved) FROM stdin;
john.green54@yahoo.com	$2b$08$Pwn3Ji6/heEH5vI72kI5n.PLgqcuWmkOzmOV6yuUKr6aSfQyoiS7y	\N	f	b35a7e3d-1a3e-45fb-8f25-f49dc9549498	t
jack.anderson@example.com	UltraSecure!Pass5	\N	f	\N	t
frank.miller@example.com	Strong456&@	\N	f	\N	t
nazar.mikhailichenko05@gmail.com	$2b$08$Z6l30InNhFiY4ufNih2zK.J05r3SmxoNgxGMIt3nzlG17txPIKe56	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaXJzdE5hbWUiOiJOYXphciIsImxhc3ROYW1lIjoiTWlraGFpbHljaGVua28iLCJlbWFpbCI6Im5hemFyLm1pa2hhaWxpY2hlbmtvMDVAZ21haWwuY29tIiwicm9sZSI6IklUIFRlY2huaWNpYW4iLCJpYXQiOjE3NDgzNTQ4NDIsImV4cCI6MTc0ODk1OTY0Mn0.QyckykQ8W7MuxcRaQA1ooZxcLDaEDX5CFrdzG4gRwr0	t	0a32febc-6f44-4746-b028-84043af87e22	t
emily.davis@example.com	Pass123!$	\N	f	\N	t
daniel.thompson@outlook.com	$2b$08$DgMDwUKagqGekRlA7so0M.0vcOahNUAhu0taeKnGghRWoGG4zRPvC	\N	f	8e6f4e86-32c7-46f4-98bc-3f156cde1024	f
sadie.smith96@gmail.com	$2b$08$06IRnDPzCQnZJaP/QzD5AOdZsQYf.4OCoCP.tYCp7fQoMvasM2bEe	\N	f	0b499bfe-f4ac-4068-8537-f5787cc60665	f
bob.williams@example.com	SafePassword2#	\N	f	\N	f
charlie.brown@example.com	RandomPass3&	\N	f	\N	f
eve.adams@example.com	StrongPass5!	\N	f	\N	f
grace.wilson@example.com	SecurePass789#	\N	f	\N	f
henry.moore@example.com	PassKeyABC1*	\N	f	\N	f
isabella.taylor@example.com	Something4%Pass	\N	f	\N	f
leo.martin@example.com	HRManager78$	\N	f	\N	f
maria.thompson@example.com	SalesForce%Pass	\N	f	\N	f
nathan.lee@example.com	RandomString_99@	\N	f	\N	f
david.clark@example.com	PassKey4@	\N	f	\N	t
karen.white@example.com	AdminPass99#	\N	f	\N	t
nazar.mikhai@gmail.com	$2b$08$mJ3u8uzWuAiHl6q0moPe.eGzy3NAEPeJJDjRPqSlHs4RuLbI7l/Q2	\N	t	e4528675-b3ab-443b-86ca-aa9b737b6058	t
nazazermik@gmail.com	$2b$08$.Wq8vbtv9rWiDmNi9RXk1O0j5pEzikoiLQTz6e46f3er6HKN4ymfK	\N	t	3df3cb13-6026-4d73-a6a6-4655248a594f	t
alice.johnson@example.com	test-pass	\N	f	\N	f
\.


--
-- Data for Name: group_members; Type: TABLE DATA; Schema: public; Owner: myuser
--

COPY public.group_members (group_id_fk, user_id_fk, is_owner) FROM stdin;
2	30	t
2	31	f
2	32	f
2	33	f
2	34	f
2	35	f
2	36	f
2	18	t
2	29	f
2	44	t
3	18	t
3	32	t
3	25	t
3	28	f
3	26	f
3	29	f
2	23	f
2	21	f
2	25	f
2	24	f
2	22	f
2	20	t
3	33	f
14	18	t
3	44	f
3	34	f
3	23	f
3	36	f
3	35	f
14	20	f
14	22	f
2	26	f
2	19	f
3	20	f
3	46	f
3	22	f
3	21	f
3	24	f
\.


--
-- Data for Name: groups; Type: TABLE DATA; Schema: public; Owner: myuser
--

COPY public.groups (id, name, description, last_modified) FROM stdin;
14	Group Test 3	asdasd asd a	2025-05-04 16:40:22.289883+00
2	Higher Managemet	Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.	2025-05-06 19:40:13.577289+00
3	Legal Team	This group consists of in-house legal professionals, compliance officers, and policy advisors responsible for reviewing and approving legal matters within the organization. Members participate in structured voting to assess contracts, regulatory updates, and internal policies, ensuring all decisions meet legal and ethical standards.	2025-05-25 16:29:22.039068+00
\.


--
-- Data for Name: logs; Type: TABLE DATA; Schema: public; Owner: myuser
--

COPY public.logs (id, user_id_fk, action, "time") FROM stdin;
\.


--
-- Data for Name: organizations; Type: TABLE DATA; Schema: public; Owner: myuser
--

COPY public.organizations (id, name, domain) FROM stdin;
1	test-org	mytests.com
2	Parsnip Original	parsnip.com
3	Tree Cutters	treecutters.com
\.


--
-- Data for Name: project_options; Type: TABLE DATA; Schema: public; Owner: myuser
--

COPY public.project_options (project_id_fk, id, title, description) FROM stdin;
54	28	Option 1 - Do whatever you want	
54	29	Option 2 - Nevermind	
58	36	Eco-Restoration Only	Focus on restoring natural habitats, planting native trees, and improving biodiversity, with minimal human-made structures.
58	37	Family Recreation Zone	Install a children’s play area, picnic benches, and safety lighting to make the park a family-friendly destination.
58	38	Community Garden & Allotments	Convert a portion of the park into managed allotments and garden plots, allowing residents to grow their own produce and promote local food sustainability.
58	39	Outdoor Event Space	Develop an open amphitheatre and event area for seasonal performances, farmers' markets, and community festivals.
58	40	Balanced Upgrade	Combine green restoration with modest infrastructure improvements: walking trails, benches, low-impact lighting, and occasional community use zones.
61	45	Task & Goal Tracker	Create a flexible task manager with support for recurring tasks, priorities, and personal goals.
61	46	Habit Builder Dashboard	Design a sleek habit-tracking dashboard with visual progress indicators, streak tracking, and reminders.
61	47	Pomodoro Timer + Analytics	Develop a customizable Pomodoro timer that logs session data and displays productivity trends over time.
28	48	Keep the status Quo	Continue operating with informal manager-by-manager discretion.
28	50	Hybrid-First Policy	Require three in-office days per week, with two flexible remote days.
28	51	Remote-First Policy	Default to remote work; on-site presence only for pre-scheduled events.
55	30	In-Office Mini-Carnival	Half-day with food trucks, tabletop games, and DIY booths in our HQ.
55	31	Volunteer Day	Partner with a local charity for a morning of volunteer work plus lunch.
59	41	Urban Green Spaces	Plants micro-forests in densely populated neighborhoods.
59	42	Digital Literacy Clinics	Provides refurbished laptops and basic tech training.
52	21	Maintain Current Coverage	Keep eight sessions per employee and provide wellness webinars.
52	22	Double Sessions to 16	Increase counseling visits and absorb the estimated 3 % premium bump.
52	23	Unlimited Tele-Therapy	Partner with a digital provider for on-demand care at a 7 % cost rise.
52	24	Stipend Model	Give each employee a £500 annual mental-health allowance to spend as needed.
60	43	Tag-and-Track Governance Only	Require owners and cost alerts on all resources; no architectural changes.
60	44	Rightsizing & Reserved Instances	Audit workloads, resize VMs, and commit to 1-year reservations to save ~15 %.
53	25	Public-Transit Subsidy	Reimburse 50 % of monthly rail or bus passes up to £60.
53	26	E-Bike & Scooter Grants	Provide a one-time £300 grant toward approved electric micromobility purchases.
53	27	Carbon Credit Rewards	Track commute emissions in an app and award gift cards for reductions over baseline.
62	52	East Wing (Former Storage Room)	Close to the tech and operations teams, minor renovations needed, moderate natural light.
62	53	2nd Floor Conference Area	Larger space, currently underused, would require relocation of occasional meetings.
62	54	Annex Building (Back Lot)	Completely separate space with room for growth, requires more extensive setup and daily commuting between buildings.
\.


--
-- Data for Name: project_participants; Type: TABLE DATA; Schema: public; Owner: myuser
--

COPY public.project_participants (project_id_fk, user_id_fk, weight, weights_submitted, votes_submitted) FROM stdin;
30	29	80	f	f
28	23	90	f	f
47	18	100	t	f
28	28	90	f	f
28	29	90	f	f
28	30	90	f	f
28	31	75	f	f
30	25	90	f	f
30	23	75	f	f
45	18	100	f	f
45	21	100	f	f
45	23	100	f	f
45	24	100	f	f
45	25	100	f	f
45	29	100	f	f
45	30	100	f	f
45	31	100	f	f
45	32	100	f	f
45	33	100	f	f
45	34	100	f	f
45	35	100	f	f
45	36	100	f	f
28	27	10	f	f
28	44	100	f	f
28	25	89	f	f
28	26	90	f	f
28	19	100	f	f
52	18	100	t	f
52	44	100	t	f
53	44	100	t	f
53	18	100	t	t
55	44	100	f	f
55	20	100	f	f
54	44	100	t	f
54	18	100	t	t
45	19	100	f	f
30	21	100	f	f
30	28	100	f	f
30	18	100	f	f
45	44	90	f	f
45	20	80	f	f
45	22	75	f	f
47	20	100	f	f
47	21	100	f	f
47	22	100	f	f
47	26	100	f	f
28	20	100	f	f
28	24	100	f	f
28	32	100	f	f
28	33	100	f	f
28	34	100	f	f
28	22	90	f	f
58	46	80	t	t
58	44	100	t	t
58	18	90	t	t
59	18	100	f	f
59	44	100	f	f
60	18	100	t	f
60	44	100	t	f
61	44	80	t	t
61	18	100	t	t
62	18	100	f	f
62	44	90	f	f
62	46	80	f	f
28	46	100	f	f
28	21	100	f	f
28	35	100	f	f
28	36	100	f	f
28	18	80	f	f
\.


--
-- Data for Name: projects; Type: TABLE DATA; Schema: public; Owner: myuser
--

COPY public.projects (id, name, description, creation_date, deadline_date, owner_fk, anonymous, status, start_date) FROM stdin;
58	Reviving Riverside Park	Riverside Park, once a bustling green space in the heart of the community, has fallen into disrepair over the past decade. The local council is now exploring options to revitalise the area, balancing environmental concerns, public use, and cost-effectiveness. Residents are invited to vote on the preferred direction for the park’s future. The outcome will help shape the planning and funding priorities for the next fiscal year.	2025-05-14 22:37:14+00	2025-05-20 00:00:00+00	18	f	ended	2025-05-14 00:00:00+00
45	Generative AI Usage Policy Adoption	Interest in leveraging generative AI tools is rising across teams, but we currently lack a unified stance on acceptable use. Recent incidents in other companies highlight the risk of IP leakage and biased outputs when guidelines are absent. At the same time, well-governed AI adoption can accelerate content creation, prototyping, and data analysis. Legal and Security have drafted a framework that balances innovation with compliance and privacy safeguards. Implementing any policy will require training, usage monitoring, and periodic audits to stay effective as the technology evolves.	2025-05-03 15:47:53+00	2025-10-08 00:00:00+00	18	f	assessment	2025-04-30 00:00:00+00
53	Green Commuting Incentive Program	Nearly 60 % of staff still drive solo to the office, contributing to our carbon footprint and parking congestion. Sustainability champions propose perks that nudge employees toward lower-emission travel without penalizing those who live far away. HR has modeled several incentive tiers; estimated annual cost ranges from negligible to £120 k depending on uptake. Facilities notes that freeing parking spaces could defer the planned garage expansion by two years. This vote determines which green-commute package we roll out in the upcoming quarter.	2025-05-12 17:01:28+00	2025-09-17 00:00:00+00	18	f	voting	2025-05-12 00:00:00+00
47	Meeting-Free Day Experiment	Continuous meetings fragment focus. Several companies now enforce one day a week with no recurring meetings. Should we trial this, and if so, how?	2025-05-01 17:16:43+00	2025-08-24 00:00:00+00	18	f	assessment	2025-05-01 00:00:00+00
61	Smart Productivity Toolkit	This project aims to build a lightweight productivity toolkit that helps users organize their daily tasks, track habits, and manage time more effectively. The toolkit will focus on simplicity, speed, and a clean user experience. Whether you're a student, professional, or hobbyist, the goal is to create something practical and easily extendable. Your vote will determine which feature set we focus on first.	2025-05-19 10:24:53+00	2025-10-16 00:00:00+00	18	f	ended	2025-05-19 00:00:00+00
54	Company-Wide Knowledge-Sharing Platform	Our internal documentation is scattered across drives and chat threads, causing duplicate work and onboarding delays. A unified knowledge-sharing platform could centralize best practices and make tribal knowledge searchable. IT has identified three SaaS solutions that integrate with our SSO and meet security standards, each with different price points and feature depth. This vote decides whether we invest in a premium solution now, start with a lighter wiki, or defer the initiative until next year.	2025-05-12 19:22:27+00	2025-08-22 00:00:00+00	18	f	cancelled	2025-05-12 00:00:00+00
55	Quarterly Team-Building Event	Morale surveys show people value informal bonding time, yet budgets are tight. We need an event that energizes the team without draining resources. Think fun, inclusive, and memorable—but also mindful of diverse preferences.	2025-05-12 20:49:36+00	2025-05-30 00:00:00+00	18	f	voting	2025-05-12 00:00:00+00
59	Select a Company Charity Partner for FY 2025	Aligning our giving with core values boosts purpose and brand reputation. Finance has pre-approved a modest donation plus matched employee contributions. Choose the nonprofit we’ll highlight in campaigns and volunteering drives.	2025-05-17 14:19:31+00	2028-06-14 00:00:00+00	18	f	assessment	2025-10-03 00:00:00+00
30	Four-Day Workweek Pilot Program	Interest in a shorter workweek is growing inside the company. Research from peer firms shows productivity often remains stable when hours are condensed. Advocates say a four-day schedule could reduce burnout and help with talent retention. Skeptics worry customer coverage and deadlines might slip, especially in support functions. Before making a permanent shift, we can run a time-boxed experiment and capture data on output, wellbeing, and customer NPS. This vote will determine whether and how we launch a four-day workweek pilot in Q3.	2025-04-28 15:39:15+00	2025-09-26 00:00:00+00	18	f	assessment	2025-08-14 00:00:00+00
52	Expand Mental-Health Benefits Package	Employee-engagement surveys indicate rising stress levels and a desire for better mental-health support. Our current plan covers only eight counseling sessions per year, which many colleagues say is insufficient. HR has benchmarked peers and found that expanded coverage correlates with lower absenteeism and higher retention. Finance warns that richer benefits could raise premiums by up to 7 %, so we must weigh cost against wellbeing and productivity gains. This vote will decide how far we extend our mental-health offerings in the next benefits cycle.	2025-05-11 21:20:22+00	2025-07-15 00:00:00+00	18	f	voting	2025-05-11 00:00:00+00
60	Cloud Cost-Optimization Initiative	Our monthly cloud spend has climbed 22 % over the last two quarters, outpacing revenue growth. Finance and DevOps agree that greater cost visibility and architectural tweaks could free up budget for innovation. However, aggressive cuts risk performance slow-downs that might hurt customer experience during peak loads. A cross-functional task force has drafted several approaches ranging from light governance to deep re-platforming. This vote will decide which cost-management path we pursue for the next fiscal year.	2025-05-17 14:30:27+00	2028-05-16 00:00:00+00	18	f	voting	2025-05-17 00:00:00+00
28	Adopt a Formal Remote-Work Policy	Our current “work from wherever” approach has grown organically, but it lacks clear guidelines. A formal policy could improve fairness, clarify expectations, and aid new hires. On the other hand, codifying rules might reduce flexibility or morale if handled poorly. We need to choose the path that best balances structure with autonomy.	2025-05-03 22:52:19+00	2025-06-26 00:00:00+00	18	f	preparation	2025-05-24 00:00:00+00
62	Opening a New Departmental Work Area	Due to the recent growth of our team and the increased demand for cross-functional collaboration, we’re considering opening a new departmental work area within the building. This area would help relieve space pressure and improve workflow between teams. We need to decide which part of the building is best suited for this expansion, based on factors like accessibility, renovation requirements, and team proximity. This decision will affect daily operations and overall team efficiency, so please review each option carefully before voting.	2025-05-24 17:03:35+00	2025-07-25 00:00:00+00	18	f	assessment	2025-05-24 00:00:00+00
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: myuser
--

COPY public.users (id, first_name, last_name, email_fk, role, organization_fk, created) FROM stdin;
19	John	Green	john.green54@yahoo.com	Finance Manager	3	2025-02-18 01:06:07+00
20	Daniel	Thompson	daniel.thompson@outlook.com	Business Director	1	2025-02-18 01:07:54+00
21	Sadie	Smith	sadie.smith96@gmail.com	CEO	2	2025-02-18 01:09:36+00
22	Alice	Johnson	alice.johnson@example.com	Software Engineer	1	2025-02-18 01:32:29+00
23	Bob	Williams	bob.williams@example.com	HR Manager	2	2025-02-18 01:32:29+00
24	Charlie	Brown	charlie.brown@example.com	Finance Analyst	3	2025-02-18 01:32:29+00
25	David	Clark	david.clark@example.com	Marketing Lead	1	2025-02-18 01:32:29+00
26	Eve	Adams	eve.adams@example.com	Sales Director	2	2025-02-18 01:32:29+00
27	Emily	Davis	emily.davis@example.com	Data Analyst	1	2025-02-18 01:33:49+00
28	Frank	Miller	frank.miller@example.com	Software Developer	1	2025-02-18 01:33:49+00
29	Grace	Wilson	grace.wilson@example.com	Project Manager	2	2025-02-18 01:33:49+00
30	Henry	Moore	henry.moore@example.com	Cybersecurity Specialist	3	2025-02-18 01:33:49+00
31	Isabella	Taylor	isabella.taylor@example.com	Network Administrator	2	2025-02-18 01:33:49+00
32	Jack	Anderson	jack.anderson@example.com	Database Administrator	3	2025-02-18 01:33:49+00
33	Karen	White	karen.white@example.com	IT Director	1	2025-02-18 01:33:49+00
34	Leo	Martin	leo.martin@example.com	HR Manager	2	2025-02-18 01:33:49+00
35	Maria	Thompson	maria.thompson@example.com	Sales Consultant	3	2025-02-18 01:33:49+00
36	Nathan	Lee	nathan.lee@example.com	Marketing Strategist	1	2025-02-18 01:33:49+00
46	Oliver	Bennett	nazazermik@gmail.com	Janitor	2	2025-05-14 22:28:31+00
44	John	Smith	nazar.mikhai@gmail.com	Manager IT	3	2025-02-27 17:10:28+00
18	Nazar	Mikhailychenko	nazar.mikhailichenko05@gmail.com	IT Technician	2	2025-02-17 19:26:23+00
\.


--
-- Data for Name: users_weights; Type: TABLE DATA; Schema: public; Owner: myuser
--

COPY public.users_weights (user_id_fk, voter_id_fk, project_id_fk, weight_from_voter) FROM stdin;
21	20	47	100
18	20	47	100
22	20	47	100
26	20	47	100
20	21	47	100
18	21	47	100
22	21	47	100
26	21	47	100
20	22	47	100
21	22	47	100
18	22	47	100
26	22	47	100
20	26	47	100
21	26	47	100
18	26	47	100
22	26	47	100
44	18	45	50
36	18	45	80
21	18	45	45
19	18	45	80
23	18	45	90
22	18	47	85
31	18	45	75
20	18	45	35
30	18	45	75
21	18	47	90
26	18	47	60
20	18	47	50
24	18	45	100
25	18	45	100
29	18	45	100
32	18	45	100
33	18	45	100
34	18	45	100
35	18	45	100
22	18	45	100
18	21	45	100
23	21	45	100
24	21	45	100
25	21	45	100
29	21	45	100
30	21	45	100
31	21	45	100
32	21	45	100
33	21	45	100
34	21	45	100
35	21	45	100
36	21	45	100
19	21	45	100
44	21	45	100
20	21	45	100
22	21	45	100
18	23	45	100
21	23	45	100
24	23	45	100
25	23	45	100
29	23	45	100
30	23	45	100
31	23	45	100
32	23	45	100
33	23	45	100
34	23	45	100
35	23	45	100
36	23	45	100
19	23	45	100
44	23	45	100
20	23	45	100
22	23	45	100
18	24	45	100
21	24	45	100
23	24	45	100
25	24	45	100
29	24	45	100
30	24	45	100
31	24	45	100
32	24	45	100
33	24	45	100
34	24	45	100
35	24	45	100
36	24	45	100
19	24	45	100
44	24	45	100
20	24	45	100
22	24	45	100
18	25	45	100
21	25	45	100
23	25	45	100
24	25	45	100
29	25	45	100
30	25	45	100
31	25	45	100
32	25	45	100
33	25	45	100
34	25	45	100
35	25	45	100
36	25	45	100
19	25	45	100
44	25	45	100
20	25	45	100
22	25	45	100
18	29	45	100
21	29	45	100
23	29	45	100
24	29	45	100
25	29	45	100
30	29	45	100
31	29	45	100
32	29	45	100
33	29	45	100
34	29	45	100
35	29	45	100
36	29	45	100
19	29	45	100
44	29	45	100
20	29	45	100
22	29	45	100
18	30	45	100
21	30	45	100
23	30	45	100
24	30	45	100
25	30	45	100
29	30	45	100
31	30	45	100
32	30	45	100
33	30	45	100
34	30	45	100
35	30	45	100
36	30	45	100
19	30	45	100
44	30	45	100
20	30	45	100
22	30	45	100
18	31	45	100
21	31	45	100
23	31	45	100
24	31	45	100
25	31	45	100
29	31	45	100
30	31	45	100
32	31	45	100
33	31	45	100
34	31	45	100
35	31	45	100
36	31	45	100
19	31	45	100
44	31	45	100
20	31	45	100
22	31	45	100
18	32	45	100
21	32	45	100
23	32	45	100
24	32	45	100
25	32	45	100
29	32	45	100
30	32	45	100
31	32	45	100
33	32	45	100
34	32	45	100
35	32	45	100
36	32	45	100
19	32	45	100
44	32	45	100
20	32	45	100
22	32	45	100
18	33	45	100
21	33	45	100
23	33	45	100
24	33	45	100
25	33	45	100
29	33	45	100
30	33	45	100
31	33	45	100
32	33	45	100
34	33	45	100
35	33	45	100
36	33	45	100
19	33	45	100
44	33	45	100
20	33	45	100
22	33	45	100
18	34	45	100
21	34	45	100
23	34	45	100
24	34	45	100
25	34	45	100
29	34	45	100
30	34	45	100
31	34	45	100
32	34	45	100
33	34	45	100
35	34	45	100
36	34	45	100
19	34	45	100
44	34	45	100
20	34	45	100
22	34	45	100
18	35	45	100
21	35	45	100
23	35	45	100
24	35	45	100
25	35	45	100
29	35	45	100
30	35	45	100
31	35	45	100
32	35	45	100
33	35	45	100
34	35	45	100
36	35	45	100
19	35	45	100
44	35	45	100
20	35	45	100
22	35	45	100
18	36	45	100
21	36	45	100
23	36	45	100
24	36	45	100
25	36	45	100
29	36	45	100
30	36	45	100
31	36	45	100
32	36	45	100
33	36	45	100
34	36	45	100
35	36	45	100
19	36	45	100
44	36	45	100
20	36	45	100
22	36	45	100
18	19	45	100
21	19	45	100
23	19	45	100
24	19	45	100
25	19	45	100
29	19	45	100
30	19	45	100
31	19	45	100
32	19	45	100
33	19	45	100
34	19	45	100
35	19	45	100
36	19	45	100
44	19	45	100
20	19	45	100
22	19	45	100
18	44	45	100
21	44	45	100
23	44	45	100
24	44	45	100
25	44	45	100
29	44	45	100
30	44	45	100
31	44	45	100
32	44	45	100
33	44	45	100
34	44	45	100
35	44	45	100
36	44	45	100
19	44	45	100
20	44	45	100
22	44	45	100
18	20	45	100
21	20	45	100
23	20	45	100
24	20	45	100
25	20	45	100
29	20	45	100
30	20	45	100
31	20	45	100
32	20	45	100
33	20	45	100
34	20	45	100
35	20	45	100
36	20	45	100
19	20	45	100
44	20	45	100
22	20	45	100
18	22	45	100
21	22	45	100
23	22	45	100
24	22	45	100
25	22	45	100
29	22	45	100
30	22	45	100
31	22	45	100
32	22	45	100
33	22	45	100
34	22	45	100
35	22	45	100
36	22	45	100
19	22	45	100
44	22	45	100
20	22	45	100
23	18	28	100
28	18	28	100
29	18	28	100
30	18	28	100
31	18	28	100
27	18	28	100
44	18	28	100
25	18	28	100
36	18	28	100
26	18	28	100
19	18	28	100
20	18	28	100
21	18	28	100
24	18	28	100
32	18	28	100
33	18	28	100
34	18	28	100
35	18	28	100
22	18	28	100
18	23	28	100
28	23	28	100
29	23	28	100
30	23	28	100
31	23	28	100
27	23	28	100
44	23	28	100
25	23	28	100
36	23	28	100
26	23	28	100
19	23	28	100
20	23	28	100
21	23	28	100
24	23	28	100
32	23	28	100
33	23	28	100
34	23	28	100
35	23	28	100
22	23	28	100
18	28	28	100
23	28	28	100
29	28	28	100
30	28	28	100
31	28	28	100
27	28	28	100
44	28	28	100
25	28	28	100
36	28	28	100
26	28	28	100
19	28	28	100
20	28	28	100
21	28	28	100
24	28	28	100
32	28	28	100
33	28	28	100
34	28	28	100
35	28	28	100
22	28	28	100
18	29	28	100
23	29	28	100
28	29	28	100
30	29	28	100
31	29	28	100
27	29	28	100
44	29	28	100
25	29	28	100
36	29	28	100
26	29	28	100
19	29	28	100
20	29	28	100
21	29	28	100
24	29	28	100
32	29	28	100
33	29	28	100
34	29	28	100
35	29	28	100
22	29	28	100
18	30	28	100
23	30	28	100
28	30	28	100
29	30	28	100
31	30	28	100
27	30	28	100
44	30	28	100
25	30	28	100
36	30	28	100
26	30	28	100
19	30	28	100
20	30	28	100
21	30	28	100
24	30	28	100
32	30	28	100
33	30	28	100
34	30	28	100
35	30	28	100
22	30	28	100
18	31	28	100
23	31	28	100
28	31	28	100
29	31	28	100
30	31	28	100
27	31	28	100
44	31	28	100
25	31	28	100
36	31	28	100
26	31	28	100
19	31	28	100
20	31	28	100
21	31	28	100
24	31	28	100
32	31	28	100
33	31	28	100
34	31	28	100
35	31	28	100
22	31	28	100
18	27	28	100
23	27	28	100
28	27	28	100
29	27	28	100
30	27	28	100
31	27	28	100
44	27	28	100
25	27	28	100
36	27	28	100
26	27	28	100
19	27	28	100
20	27	28	100
21	27	28	100
24	27	28	100
32	27	28	100
33	27	28	100
34	27	28	100
35	27	28	100
22	27	28	100
18	44	28	100
23	44	28	100
28	44	28	100
29	44	28	100
30	44	28	100
31	44	28	100
27	44	28	100
25	44	28	100
36	44	28	100
26	44	28	100
19	44	28	100
20	44	28	100
21	44	28	100
24	44	28	100
32	44	28	100
33	44	28	100
34	44	28	100
35	44	28	100
22	44	28	100
18	25	28	100
23	25	28	100
28	25	28	100
29	25	28	100
30	25	28	100
31	25	28	100
27	25	28	100
44	25	28	100
36	25	28	100
26	25	28	100
19	25	28	100
20	25	28	100
21	25	28	100
24	25	28	100
32	25	28	100
33	25	28	100
34	25	28	100
35	25	28	100
22	25	28	100
18	36	28	100
23	36	28	100
28	36	28	100
29	36	28	100
30	36	28	100
31	36	28	100
27	36	28	100
44	36	28	100
25	36	28	100
26	36	28	100
19	36	28	100
20	36	28	100
21	36	28	100
24	36	28	100
32	36	28	100
33	36	28	100
34	36	28	100
35	36	28	100
22	36	28	100
18	26	28	100
23	26	28	100
28	26	28	100
29	26	28	100
30	26	28	100
31	26	28	100
27	26	28	100
44	26	28	100
25	26	28	100
36	26	28	100
19	26	28	100
20	26	28	100
21	26	28	100
24	26	28	100
32	26	28	100
33	26	28	100
34	26	28	100
35	26	28	100
22	26	28	100
18	19	28	100
23	19	28	100
28	19	28	100
29	19	28	100
30	19	28	100
31	19	28	100
27	19	28	100
44	19	28	100
25	19	28	100
36	19	28	100
26	19	28	100
20	19	28	100
21	19	28	100
24	19	28	100
32	19	28	100
33	19	28	100
34	19	28	100
35	19	28	100
22	19	28	100
18	20	28	100
23	20	28	100
28	20	28	100
29	20	28	100
30	20	28	100
31	20	28	100
27	20	28	100
44	20	28	100
25	20	28	100
36	20	28	100
26	20	28	100
19	20	28	100
21	20	28	100
24	20	28	100
32	20	28	100
33	20	28	100
34	20	28	100
35	20	28	100
22	20	28	100
18	21	28	100
23	21	28	100
28	21	28	100
29	21	28	100
30	21	28	100
31	21	28	100
27	21	28	100
44	21	28	100
25	21	28	100
36	21	28	100
26	21	28	100
19	21	28	100
20	21	28	100
24	21	28	100
32	21	28	100
33	21	28	100
34	21	28	100
35	21	28	100
22	21	28	100
18	24	28	100
23	24	28	100
28	24	28	100
29	24	28	100
30	24	28	100
31	24	28	100
27	24	28	100
44	24	28	100
25	24	28	100
36	24	28	100
26	24	28	100
19	24	28	100
20	24	28	100
21	24	28	100
32	24	28	100
33	24	28	100
34	24	28	100
35	24	28	100
22	24	28	100
18	32	28	100
23	32	28	100
28	32	28	100
29	32	28	100
30	32	28	100
31	32	28	100
27	32	28	100
44	32	28	100
25	32	28	100
36	32	28	100
26	32	28	100
19	32	28	100
20	32	28	100
21	32	28	100
24	32	28	100
33	32	28	100
34	32	28	100
35	32	28	100
22	32	28	100
18	33	28	100
23	33	28	100
28	33	28	100
29	33	28	100
30	33	28	100
31	33	28	100
27	33	28	100
44	33	28	100
25	33	28	100
36	33	28	100
26	33	28	100
19	33	28	100
20	33	28	100
21	33	28	100
24	33	28	100
32	33	28	100
34	33	28	100
35	33	28	100
22	33	28	100
18	34	28	100
23	34	28	100
28	34	28	100
29	34	28	100
30	34	28	100
31	34	28	100
27	34	28	100
44	34	28	100
25	34	28	100
36	34	28	100
26	34	28	100
19	34	28	100
20	34	28	100
21	34	28	100
24	34	28	100
32	34	28	100
33	34	28	100
35	34	28	100
22	34	28	100
18	35	28	100
23	35	28	100
28	35	28	100
29	35	28	100
30	35	28	100
31	35	28	100
27	35	28	100
44	35	28	100
25	35	28	100
36	35	28	100
26	35	28	100
19	35	28	100
20	35	28	100
21	35	28	100
24	35	28	100
32	35	28	100
33	35	28	100
34	35	28	100
22	35	28	100
18	22	28	100
23	22	28	100
28	22	28	100
29	22	28	100
30	22	28	100
31	22	28	100
27	22	28	100
44	22	28	100
25	22	28	100
36	22	28	100
26	22	28	100
19	22	28	100
20	22	28	100
21	22	28	100
24	22	28	100
32	22	28	100
33	22	28	100
34	22	28	100
35	22	28	100
44	18	52	90
18	44	52	75
44	18	53	85
18	44	53	90
18	44	54	100
20	44	55	100
44	20	55	100
44	18	54	85
18	46	58	100
46	44	58	100
46	18	58	100
44	18	58	80
18	44	58	90
44	46	58	75
44	18	59	100
18	44	59	100
44	18	60	90
18	44	60	80
44	18	61	75
18	44	61	95
44	18	62	100
46	18	62	100
18	44	62	100
46	44	62	100
18	46	62	100
44	46	62	100
\.


--
-- Data for Name: votes; Type: TABLE DATA; Schema: public; Owner: myuser
--

COPY public.votes (user_id_fk, option_id_fk, score) FROM stdin;
18	28	100
18	29	65
44	23	100
18	23	35
18	24	40
44	21	90
44	22	45
44	24	85
46	37	100
44	26	55
44	27	95
44	25	75
18	26	40
18	25	90
18	27	60
44	28	100
44	29	100
44	30	100
44	31	100
20	30	100
20	31	100
46	40	75
46	38	25
46	39	70
46	36	25
44	37	85
44	36	35
44	38	50
44	39	70
44	40	90
18	36	50
18	37	75
18	38	25
18	39	60
18	40	75
18	41	100
18	42	100
44	41	100
44	42	100
44	43	100
44	44	100
18	45	100
44	47	25
44	45	50
18	46	50
18	47	25
44	46	100
18	52	100
18	53	100
18	54	100
44	52	100
44	53	100
44	54	100
46	52	100
46	53	100
46	54	100
18	44	90
18	43	40
18	21	35
18	22	100
\.


--
-- Name: groups_id_seq; Type: SEQUENCE SET; Schema: public; Owner: myuser
--

SELECT pg_catalog.setval('public.groups_id_seq', 18, true);


--
-- Name: logs_id_seq; Type: SEQUENCE SET; Schema: public; Owner: myuser
--

SELECT pg_catalog.setval('public.logs_id_seq', 1, false);


--
-- Name: organizations_id_seq; Type: SEQUENCE SET; Schema: public; Owner: myuser
--

SELECT pg_catalog.setval('public.organizations_id_seq', 3, true);


--
-- Name: project_options_id_seq; Type: SEQUENCE SET; Schema: public; Owner: myuser
--

SELECT pg_catalog.setval('public.project_options_id_seq', 55, true);


--
-- Name: projects_id_seq; Type: SEQUENCE SET; Schema: public; Owner: myuser
--

SELECT pg_catalog.setval('public.projects_id_seq', 62, true);


--
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: myuser
--

SELECT pg_catalog.setval('public.users_id_seq', 49, true);


--
-- Name: credentials credentials_pkey; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.credentials
    ADD CONSTRAINT credentials_pkey PRIMARY KEY (email);


--
-- Name: group_members group_members_pkey; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.group_members
    ADD CONSTRAINT group_members_pkey PRIMARY KEY (group_id_fk, user_id_fk);


--
-- Name: groups groups_name_unique; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.groups
    ADD CONSTRAINT groups_name_unique UNIQUE (name);


--
-- Name: groups groups_pkey; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.groups
    ADD CONSTRAINT groups_pkey PRIMARY KEY (id);


--
-- Name: logs logs_pkey; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.logs
    ADD CONSTRAINT logs_pkey PRIMARY KEY (id);


--
-- Name: organizations organizations_pkey; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.organizations
    ADD CONSTRAINT organizations_pkey PRIMARY KEY (id);


--
-- Name: project_options project_options_pkey; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.project_options
    ADD CONSTRAINT project_options_pkey PRIMARY KEY (id);


--
-- Name: project_participants project_participants_pkey; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.project_participants
    ADD CONSTRAINT project_participants_pkey PRIMARY KEY (project_id_fk, user_id_fk);


--
-- Name: projects projects_name_unique; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.projects
    ADD CONSTRAINT projects_name_unique UNIQUE (name);


--
-- Name: projects projects_pkey; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.projects
    ADD CONSTRAINT projects_pkey PRIMARY KEY (id);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: users_weights users_weights_pkey; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.users_weights
    ADD CONSTRAINT users_weights_pkey PRIMARY KEY (user_id_fk, voter_id_fk, project_id_fk);


--
-- Name: votes votes_pkey; Type: CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.votes
    ADD CONSTRAINT votes_pkey PRIMARY KEY (user_id_fk, option_id_fk);


--
-- Name: group_members group_members_group_id_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.group_members
    ADD CONSTRAINT group_members_group_id_fk_fkey FOREIGN KEY (group_id_fk) REFERENCES public.groups(id) ON DELETE CASCADE;


--
-- Name: group_members group_members_user_id_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.group_members
    ADD CONSTRAINT group_members_user_id_fk_fkey FOREIGN KEY (user_id_fk) REFERENCES public.users(id);


--
-- Name: logs logs_user_id_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.logs
    ADD CONSTRAINT logs_user_id_fk_fkey FOREIGN KEY (user_id_fk) REFERENCES public.users(id);


--
-- Name: project_options project_options_project_id_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.project_options
    ADD CONSTRAINT project_options_project_id_fk_fkey FOREIGN KEY (project_id_fk) REFERENCES public.projects(id);


--
-- Name: project_participants project_participants_project_id_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.project_participants
    ADD CONSTRAINT project_participants_project_id_fk_fkey FOREIGN KEY (project_id_fk) REFERENCES public.projects(id) ON DELETE CASCADE;


--
-- Name: project_participants project_participants_user_id_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.project_participants
    ADD CONSTRAINT project_participants_user_id_fk_fkey FOREIGN KEY (user_id_fk) REFERENCES public.users(id);


--
-- Name: projects projects_owner_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.projects
    ADD CONSTRAINT projects_owner_fk_fkey FOREIGN KEY (owner_fk) REFERENCES public.users(id);


--
-- Name: users users_email_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_fk_fkey FOREIGN KEY (email_fk) REFERENCES public.credentials(email) ON UPDATE CASCADE;


--
-- Name: users users_organization_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_organization_fk_fkey FOREIGN KEY (organization_fk) REFERENCES public.organizations(id);


--
-- Name: users_weights users_weights_project_id_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.users_weights
    ADD CONSTRAINT users_weights_project_id_fk_fkey FOREIGN KEY (project_id_fk) REFERENCES public.projects(id);


--
-- Name: users_weights users_weights_user_id_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.users_weights
    ADD CONSTRAINT users_weights_user_id_fk_fkey FOREIGN KEY (user_id_fk) REFERENCES public.users(id);


--
-- Name: users_weights users_weights_voter_id_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.users_weights
    ADD CONSTRAINT users_weights_voter_id_fk_fkey FOREIGN KEY (voter_id_fk) REFERENCES public.users(id);


--
-- Name: votes votes_option_id_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.votes
    ADD CONSTRAINT votes_option_id_fk_fkey FOREIGN KEY (option_id_fk) REFERENCES public.project_options(id);


--
-- Name: votes votes_user_id_fk_fkey; Type: FK CONSTRAINT; Schema: public; Owner: myuser
--

ALTER TABLE ONLY public.votes
    ADD CONSTRAINT votes_user_id_fk_fkey FOREIGN KEY (user_id_fk) REFERENCES public.users(id);


--
-- Name: TABLE credentials; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.credentials TO server_access WITH GRANT OPTION;


--
-- Name: TABLE group_members; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.group_members TO server_access WITH GRANT OPTION;


--
-- Name: TABLE groups; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.groups TO server_access WITH GRANT OPTION;


--
-- Name: SEQUENCE groups_id_seq; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,USAGE ON SEQUENCE public.groups_id_seq TO server_access;


--
-- Name: TABLE logs; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.logs TO server_access WITH GRANT OPTION;


--
-- Name: TABLE organizations; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.organizations TO server_access WITH GRANT OPTION;


--
-- Name: TABLE project_options; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.project_options TO server_access WITH GRANT OPTION;


--
-- Name: SEQUENCE project_options_id_seq; Type: ACL; Schema: public; Owner: myuser
--

GRANT USAGE,UPDATE ON SEQUENCE public.project_options_id_seq TO server_access;


--
-- Name: TABLE project_participants; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.project_participants TO server_access WITH GRANT OPTION;


--
-- Name: TABLE projects; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.projects TO server_access WITH GRANT OPTION;


--
-- Name: SEQUENCE projects_id_seq; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,USAGE ON SEQUENCE public.projects_id_seq TO server_access;


--
-- Name: TABLE users; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.users TO server_access WITH GRANT OPTION;


--
-- Name: SEQUENCE users_id_seq; Type: ACL; Schema: public; Owner: myuser
--

GRANT ALL ON SEQUENCE public.users_id_seq TO server_access;


--
-- Name: TABLE users_weights; Type: ACL; Schema: public; Owner: myuser
--

GRANT TRIGGER,TRUNCATE,MAINTAIN ON TABLE public.users_weights TO server_access;
GRANT SELECT,INSERT,REFERENCES,DELETE,UPDATE ON TABLE public.users_weights TO server_access WITH GRANT OPTION;


--
-- Name: TABLE votes; Type: ACL; Schema: public; Owner: myuser
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.votes TO server_access WITH GRANT OPTION;


--
-- Name: DEFAULT PRIVILEGES FOR SEQUENCES; Type: DEFAULT ACL; Schema: -; Owner: myuser
--

ALTER DEFAULT PRIVILEGES FOR ROLE myuser GRANT ALL ON SEQUENCES TO server_access;


--
-- Name: DEFAULT PRIVILEGES FOR TYPES; Type: DEFAULT ACL; Schema: -; Owner: myuser
--

ALTER DEFAULT PRIVILEGES FOR ROLE myuser GRANT ALL ON TYPES TO server_access;


--
-- Name: DEFAULT PRIVILEGES FOR FUNCTIONS; Type: DEFAULT ACL; Schema: -; Owner: myuser
--

ALTER DEFAULT PRIVILEGES FOR ROLE myuser GRANT ALL ON FUNCTIONS TO server_access;


--
-- Name: DEFAULT PRIVILEGES FOR TABLES; Type: DEFAULT ACL; Schema: -; Owner: myuser
--

ALTER DEFAULT PRIVILEGES FOR ROLE myuser GRANT TRIGGER,TRUNCATE,MAINTAIN ON TABLES TO server_access;
ALTER DEFAULT PRIVILEGES FOR ROLE myuser GRANT SELECT,INSERT,REFERENCES,DELETE,UPDATE ON TABLES TO server_access WITH GRANT OPTION;


--
-- PostgreSQL database dump complete
--

--
-- PostgreSQL database cluster dump complete
--

