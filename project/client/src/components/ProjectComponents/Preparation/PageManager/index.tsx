import { ReactNode } from "react";
import { motion } from "motion/react";
import "./styles.scss";

interface Props {
  pages: ReactNode[];
  pageNumber: number;
}

export default function PageManager({ pages, pageNumber }: Props) {
  return (
    <div className="page-manager-contaier">
      {pages.map((p, i) => (
        <motion.div
          key={i}
          style={{ left: `${(i - pageNumber) * 200}%` }}
          animate={{
            left: `${(i - pageNumber) * 200}%`,
            transition: { ease: ["circInOut"], duration: 0.5 },
          }}
        >
          {p}
        </motion.div>
      ))}
    </div>
  );
}
