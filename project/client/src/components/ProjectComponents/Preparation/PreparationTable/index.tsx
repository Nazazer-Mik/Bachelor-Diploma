import { ProjectMember } from "../../../../models/project";
import {
  useRowSelect,
  HeaderCellSelect,
  CellSelect,
  SelectTypes,
  Select,
} from "@table-library/react-table-library/select";
import { Action, State } from "@table-library/react-table-library/types/common";
import { useTheme } from "@table-library/react-table-library/theme";
import { getTheme } from "@table-library/react-table-library/baseline";
import {
  Table,
  Header,
  HeaderRow,
  HeaderCell,
  Body,
  Row,
  Cell,
} from "@table-library/react-table-library/table";
import CommonInput from "../../../CommonInput";
import "./styles.scss";
import $api from "../../../../http/axios-client";
import { Checkbox, createTheme, ThemeProvider } from "@mui/material";
import useSettingsStore from "../../../../store/settingsStore";

interface Props {
  members: ProjectMember[];
  select: Select<ProjectMember>;
  projectId: string;
}

export default function PreparationTable({
  members,
  select,
  projectId,
}: Props) {
  const theme = useTheme([
    getTheme(),
    {
      Table: `
            --data-table-library_grid-template-columns:  0.1fr 0.1fr 1fr 1fr;
          `,
    },
  ]);

  const updateWeight = async (userId: string, weight: number) => {
    try {
      const clampedWeight = Math.max(Math.min(weight, 100), 1);

      await $api.put(`/projects/${projectId}/member`, {
        data: {
          userId,
          weight: clampedWeight,
        },
      });
    } catch (e) {
      console.log(e);
    }
  };

  // Checkbox Styles
  const darkMode = useSettingsStore((state) => state.darkModeEnabled);
  const checkBoxTheme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: {
        main: "#30638e",
      },
    },
  });

  return (
    <ThemeProvider theme={checkBoxTheme}>
      <Table data={{ nodes: members }} select={select} theme={theme}>
        {(tableList: ProjectMember[]) => (
          <>
            <Header>
              <HeaderRow>
                <HeaderCell stiff>
                  <Checkbox
                    size="small"
                    checked={select.state.all}
                    indeterminate={!select.state.all && !select.state.none}
                    onChange={select.fns.onToggleAll}
                  />
                </HeaderCell>
                <HeaderCell />
                <HeaderCell>Full Name</HeaderCell>
                <HeaderCell>Power (1 - 100)</HeaderCell>
              </HeaderRow>
            </Header>

            <Body>
              {tableList?.map((item) => (
                <Row key={item.id} item={item}>
                  <Cell stiff>
                    <Checkbox
                      size="small"
                      checked={select.state.ids.includes(item.id)}
                      onChange={() => select.fns.onToggleById(item.id)}
                    />
                  </Cell>
                  <Cell>{item.icon}</Cell>
                  <Cell>{item.name}</Cell>
                  <Cell>
                    <CommonInput
                      type="number"
                      defaultValue={String(item.weight)}
                      onChange={() => {}}
                      onBlur={(e) =>
                        updateWeight(String(item.id), e.target.value)
                      }
                      min={1}
                      max={100}
                    />
                  </Cell>
                </Row>
              ))}
            </Body>
          </>
        )}
      </Table>
    </ThemeProvider>
  );
}
