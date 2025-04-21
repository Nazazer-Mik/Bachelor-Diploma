import {
  IoIosArrowDropleftCircle,
  IoIosArrowDroprightCircle,
} from "react-icons/io";
import "./styles.scss";

export default function PagePanel({
  currentPage,
  totalPages,
  setPage,
}: {
  currentPage: number;
  totalPages: number;
  setPage: (num: number) => void;
}) {
  const clamp = (n: number, min: number, max: number) =>
    Math.min(Math.max(n, min), max);

  const switchPage = (newPage: number) => {
    const numberVerified = clamp(newPage, 1, totalPages);
    setPage(numberVerified);
  };

  const generatePages = () => {
    const collection = [];

    const startPage = Math.max(currentPage - 2, 1);
    const endPage = Math.min(currentPage + 2, totalPages);

    for (let i = startPage; i <= endPage; i++) {
      collection.push(
        <div
          onClick={() => setPage(i)}
          className={i === currentPage ? "current" : ""}
          key={i}
        >
          {i}
        </div>
      );
    }

    return collection;
  };
  return (
    <div className="pages-container">
      <div className="pages-wrapper">
        <IoIosArrowDropleftCircle onClick={() => switchPage(currentPage - 1)} />
        {generatePages()}
        <IoIosArrowDroprightCircle
          onClick={() => switchPage(currentPage + 1)}
        />
      </div>
    </div>
  );
}
