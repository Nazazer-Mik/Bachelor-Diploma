import { ProjectMember } from "../../../models/project";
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
import CommonInput from "../../CommonInput";
import "./styles.scss";

interface Props {
  members: ProjectMember[];
  select: Select<ProjectMember>;
}

export default function PreparationTable({ members, select }: Props) {
  const theme = useTheme([
    getTheme(),
    {
      Table: `
            --data-table-library_grid-template-columns:  0.1fr 0.1fr 1fr 1fr;
          `,
    },
  ]);

  return (
    <Table data={{ nodes: members }} select={select} theme={theme}>
      {(tableList: ProjectMember[]) => (
        <>
          <Header>
            <HeaderRow>
              <HeaderCellSelect />
              <HeaderCell />
              <HeaderCell>Full Name</HeaderCell>
              <HeaderCell>Power</HeaderCell>
            </HeaderRow>
          </Header>

          <Body>
            {tableList?.map((item) => (
              <Row key={item.id} item={item}>
                <CellSelect item={item} />
                <Cell>{item.icon}</Cell>
                <Cell>{item.name}</Cell>
                <Cell>
                  <CommonInput
                    type="number"
                    value={String(item.weight)}
                    onChange={() => {}}
                  />
                </Cell>
              </Row>
            ))}
          </Body>
        </>
      )}
    </Table>
  );
}
