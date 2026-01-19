import { memo } from "react";
import { cva, cx } from "../../../../styled-system/css";

const tableHeaderDividerStyle = cva({
  base: {
    position: "absolute",
    left: 0,
    top: "calc(50% - 40%)",
    height: "80%",
    width: "1px",
    zIndex: 1000,
    background: "sd.system.color.component.outline",
  },
});

export const Divider = () => {
  return <div className={cx(tableHeaderDividerStyle())} />;
};

export default memo(Divider);
