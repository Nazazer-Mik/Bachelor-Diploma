import { FaCalendarAlt, FaCalendarCheck } from "react-icons/fa";
import { ProjectFullId } from "../../../../models/project";
import "./styles.scss";
import AssessmentUserCard from "../AssessmentUserCard";
import UserIcon from "../../../SVG/UserIcon";
import { motion } from "motion/react";
import { createTheme, TextField } from "@mui/material";
import { ThemeProvider } from "@emotion/react";
import { IoSearchOutline } from "react-icons/io5";

interface Props {
  project: ProjectFullId;
}

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#fffbfa",
    },
  },
  components: {
    MuiInputLabel: {
      styleOverrides: {
        root: {
          paddingLeft: "25px",
          fontFamily: "Quicksand, sans-serif",
          fontSize: "1.2em",
        },
      },
    },
    MuiInput: {
      styleOverrides: {
        input: {
          paddingLeft: "25px",
          fontFamily: "Quicksand, sans-serif",
          fontSize: "1.2em",
          fontWeight: 600,
          color: "#fffbfa",
        },
      },
    },
  },
});

export default function AssessmentProjectPage({ project }: Props) {
  // const fetchMembers = async (tbCfg: TableConfigType) => {
  //   if (!project.id) return;

  //   const res = await $api.get(`/projects/${project.id}/members`, {
  //     params: {
  //       pageNumber: tbCfg.page,
  //       pageSize: tbCfg.membersByPage,
  //       search: tbCfg.search,
  //     },
  //   });

  //   // Temporary measure until user icons are stored
  //   const membersWithIcons = (res.data.members as ProjectMember[]).map((m) => ({
  //     ...m,
  //     icon: <UserIcon />,
  //   }));

  //   setMembers(membersWithIcons);
  //   setTableConfig((state) => ({ ...state, totalPages: res.data.totalPages }));
  // };

  return (
    <div className="project-assessment-container">
      <div className="main-content">
        <h1>Voting Power Assignment</h1>
        <ThemeProvider theme={theme}>
          <div className="search-wrapper">
            <TextField
              id="standard-basic"
              type="search"
              label={
                <div className="search-label">
                  <IoSearchOutline />
                  <div>Search...</div>
                </div>
              }
              variant="standard"
              fullWidth={true}
            />
          </div>
        </ThemeProvider>
        <div className="card-container">
          <AssessmentUserCard
            name="Nazar Mikhailychenko"
            avatar={<UserIcon />}
          />
          <AssessmentUserCard
            name="Nazar Mikhailychenko"
            avatar={<UserIcon />}
          />
          <AssessmentUserCard
            name="Nazar Mikhailychenko"
            avatar={<UserIcon />}
          />
          <AssessmentUserCard
            name="Nazar Mikhailychenko"
            avatar={<UserIcon />}
          />
          <AssessmentUserCard
            name="Nazar Mikhailychenko"
            avatar={<UserIcon />}
          />
          <AssessmentUserCard
            name="Nazar Mikhailychenko"
            avatar={<UserIcon />}
          />
          <AssessmentUserCard
            name="Nazar Mikhailychenko"
            avatar={<UserIcon />}
          />
          <AssessmentUserCard
            name="Nazar Mikhailychenko"
            avatar={<UserIcon />}
          />
          <AssessmentUserCard
            name="Nazar Mikhailychenko"
            avatar={<UserIcon />}
          />
        </div>
      </div>
      <div className="project-details">
        <h3>Project details</h3>
        <p>
          <b>Name: </b>
          {project.name}
        </p>
        <p>
          <b>Description: </b>
          <br />
          {project.description}
        </p>
        <div>
          <div className="date-row">
            <FaCalendarAlt />
            <p>
              <b>Start Date: </b>
            </p>
            <p>{project?.startDate.buildStringDate()}</p>
          </div>
          <div className="date-row">
            <FaCalendarCheck />
            <p>
              <b>End Date: </b>
            </p>
            <p> {project?.endDate.buildStringDate()}</p>
          </div>
        </div>
        <div className="submit-section">
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Submit Weights
          </motion.button>
        </div>
      </div>
    </div>
  );
}
