import { legendClasses, pieArcLabelClasses, PieChart } from "@mui/x-charts";
import { ProjectVote } from "../../../../models/project";

export default function VotesPieChart({
  votes,
}: {
  votes: ProjectVote[] | undefined;
}) {
  const valueFormatter = (item: { value: number }) => `${item.value}%`;

  return (
    <PieChart
      series={[
        {
          data:
            votes?.map((v) => ({
              id: v.id,
              value: v.score,
              label: v.title,
            })) || [],
          innerRadius: 25,
          outerRadius: 150,
          cornerRadius: 6,
          paddingAngle: 3,
          arcLabel: valueFormatter,
          arcLabelMinAngle: 30,
          valueFormatter,
          highlighted: { outerRadius: 160, innerRadius: 35 },
          highlightScope: { highlight: "item" },
        },
      ]}
      height={(votes?.length || 1) * 20 + 350}
      sx={{
        [`& .${pieArcLabelClasses.root}`]: {
          fill: "#fffbfa",
          fontWeight: "bold",
          fontFamily: "Cal Sans, sans-serif",
          fontSize: "1.1em",
          letterSpacing: "1px",
          textShadow: "0 0 5px rgba(0, 0, 0, 0.5)",
        },
        "& path": {
          stroke: "transparent",
          strokeWidth: 0,
          filter: "drop-shadow(0px 0px 5px rgba(0, 0, 0, 0.3))",
        },
        [`& .${legendClasses.root}`]: {
          fontFamily: "Poppins, sans-serif",
          color: "#fffbfa",
          fontSize: "1.1em",
          fontWeight: 600,
          textShadow: "0 0 5px rgba(0, 0, 0, 0.25)",
          letterSpacing: "2px",
          maxWidth: "90%",

          "& li": {
            marginBottom: "10px",
            lineHeight: 1.5,
          },
        },
        [`& .${legendClasses.mark}`]: {
          width: 20,
          height: 20,
          borderRadius: "50%",
          marginRight: "10px",
          filter: "drop-shadow(0 0 5px rgba(0, 0, 0, 0.1))",
        },
      }}
    />
  );
}
