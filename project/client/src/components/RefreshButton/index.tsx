import "./styles.scss";
import { motion, useAnimate } from "motion/react";
import { HiOutlineRefresh } from "react-icons/hi";

export default function RefreshButton({
  onRefresh,
}: {
  onRefresh: () => void;
}) {
  const [scope, animate] = useAnimate();
  const onClickAnimate = async () => {
    await animate(
      scope.current,
      { rotate: -360 },
      { type: "tween", duration: 1, ease: "backOut" }
    );
    await animate(scope.current, { rotate: 0 }, { duration: 0 });
  };

  return (
    <div
      className="refresh-button"
      onClick={() => {
        onClickAnimate();
        onRefresh();
      }}
    >
      <motion.div ref={scope}>
        <HiOutlineRefresh />
      </motion.div>
    </div>
  );
}
