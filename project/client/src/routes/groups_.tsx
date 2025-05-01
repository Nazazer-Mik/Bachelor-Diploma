import { createFileRoute } from "@tanstack/react-router";
import TopBar from "../components/TopBar";
import "../styles/groups.scss";
import ViewType from "../components/ViewType";
import SimpleTable from "../components/SimpleTable";
import { useEffect, useRef, useState } from "react";
import GroupPreview from "../components/GroupPreview";
import $api from "../http/axios-client";
import { Group } from "../models/group";
import useSettingsStore from "../store/settingsStore";
import TableButton from "../components/TableButton";
import { FaPlus } from "react-icons/fa";
import { FiPlus } from "react-icons/fi";
import { ModalWindow, ModalWindowRow } from "../components/ModalWindow";
import CommonInput from "../components/CommonInput";
import CommonTextarea from "../components/CommonTextarea";
import { useForm } from "react-hook-form";
import { useDebounce } from "@uidotdev/usehooks";
import FlowerIcon from "../components/SVG/FlowerIcon";

export const Route = createFileRoute("/groups_")({
  component: RouteComponent,
});

function RouteComponent() {
  const [groups, setGroups] = useState<string[][] | null>(null);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);

  // Tracking container width for custom styling to work
  const [width, setWidth] = useState(0);
  const container = useRef<HTMLDivElement | null>(null);

  // Saving setting of groups view (Grid OR List view)
  const groupsView = useSettingsStore((state) => state.groupsView);
  const setGroupsView = useSettingsStore((state) => state.setGroupsView);

  const fetchGroups = async () => {
    const groups = (
      await $api.get("groups", {
        params: {
          search,
        },
      })
    ).data.groups as Group[];

    const converted = groups.map((g) => [
      String(g.id),
      g.name,
      String(g.membersNumber),
    ]);

    return converted;
  };

  useEffect(() => {
    if (!container.current) return;

    const resizeObserver = new ResizeObserver(() => {
      if (container.current?.offsetWidth !== width) {
        setWidth(container.current?.offsetWidth as number);
      }
    });
    resizeObserver.observe(container.current);

    fetchGroups().then((val) => setGroups(val));

    return function cleanup() {
      resizeObserver.disconnect();
    };
  }, [container.current, debouncedSearch]);

  // MODAL WINDOW SETUP
  const [open, setOpen] = useState(false);

  type GroupFormInputs = {
    name: string;
    description: string;
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitted },
  } = useForm<GroupFormInputs>();
  const addGroupPost = async (data: GroupFormInputs) => {
    await $api.post("/groups", {
      name: data.name,
      description: data.description,
    });

    const newGroups = await fetchGroups();
    setGroups(newGroups);
    setOpen(false);
    reset();
  };

  return (
    <div className="groups">
      <TopBar color="secondary" search={search} setSearch={setSearch} />
      <div className="groups-container" ref={container}>
        <div className="instrument-panel">
          <TableButton
            innerIcon={<FiPlus />}
            innerText="Add Group"
            onClick={() => setOpen(true)}
          />
          <ViewType
            viewState={{ viewType: groupsView, setViewType: setGroupsView }}
            containerWidth={width}
          />
        </div>

        {groups?.length ? (
          <>
            {groupsView === "list" ? (
              <SimpleTable
                headings={["Group Name", "Number of Members"]}
                data={groups}
                useInitials={true}
                idPresent={true}
              />
            ) : (
              groups?.map((row) => (
                <GroupPreview id={row[0]} name={row[1]} members={row[2]} />
              ))
            )}
          </>
        ) : (
          <div className="no-members-global">
            <div>No groups found here...</div>
            <FlowerIcon />
          </div>
        )}
      </div>
      <ModalWindow
        type="form"
        title="Add new group"
        open={open}
        onClose={() => {
          setOpen(false);
          reset();
        }}
        onSubmit={handleSubmit(addGroupPost)}
      >
        <form>
          <ModalWindowRow>
            <label>Group Name:</label>
            <CommonInput
              type="text"
              value=""
              onChange={() => {}}
              placeholder="Informative Name..."
              formProps={register("name", { required: true })}
              showError={Boolean(isSubmitted && errors.name)}
            />
          </ModalWindowRow>

          <ModalWindowRow>
            <label>Group Description:</label>
            <CommonTextarea
              value=""
              onChange={() => {}}
              placeholder="This group was created for..."
              formProps={register("description", {
                required: true,
              })}
              showError={Boolean(isSubmitted && errors.description)}
            />
          </ModalWindowRow>

          {isSubmitted && (errors.name || errors.description) && (
            <p className="group-creation-error">
              Please fill the {errors.name ? "Name" : "Description"} field.
            </p>
          )}
        </form>
      </ModalWindow>
    </div>
  );
}
