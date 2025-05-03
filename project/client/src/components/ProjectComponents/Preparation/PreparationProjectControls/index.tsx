import React, { Dispatch, SetStateAction } from "react";
import TableButton from "../../../TableButton";
import { IoClose } from "react-icons/io5";
import { FaCloudUploadAlt } from "react-icons/fa";
import "./styles.scss";
import { GrFormNextLink, GrLinkNext, GrLinkPrevious } from "react-icons/gr";

interface Props {
  onPublish: () => void;
  onDelete: () => void;
  pageNumber: number;
  setPageNumber: Dispatch<SetStateAction<number>>;
}

export default function PreparationProjectControls({
  onPublish,
  onDelete,
  pageNumber,
  setPageNumber,
}: Props) {
  const nextPageBtn = (
    <TableButton
      innerText="Next page"
      innerIcon={<GrLinkNext />}
      onClick={() => setPageNumber((p) => p + 1)}
      svgPosition="right"
    />
  );

  const prevPageBtn = (
    <TableButton
      innerText="Previous page"
      innerIcon={<GrLinkPrevious />}
      onClick={() => setPageNumber((p) => p - 1)}
      color="#c08830"
    />
  );

  return (
    <div className="project-controls">
      <TableButton
        innerText="Delete Project"
        innerIcon={<IoClose />}
        onClick={onDelete}
        color="#D1495B"
      />

      {pageNumber > 0 && prevPageBtn}

      {pageNumber === 1 ? (
        <TableButton
          innerText="Publish Project"
          innerIcon={<FaCloudUploadAlt />}
          onClick={onPublish}
        />
      ) : (
        nextPageBtn
      )}
    </div>
  );
}
