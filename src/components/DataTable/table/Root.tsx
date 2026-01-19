import { memo, ReactNode } from "react";
import { sva } from "../../../../styled-system/css";
import { cx } from "../../../../styled-system/css";

const tableRootStyles = sva({
  slots: ["container", "table"],
  base: {
    container: {
      w: "fit-content",
      border: "1px solid",
      borderColor: "sd.system.color.component.outline",
      borderRadius: "4px",
      overflow: "hidden",
      boxShadow: "sm",
      background: "sd.system.color.component.surface",
      overflowX: "auto",
    },
    table: {
      w: "100%",
      borderCollapse: "collapse",
      borderSpacing: 0,
      flexDirection: "column",
      outline: "none",
      overflow: "scroll",
      borderWidth: 0,
      _scrollbar: {
        height: "14px",
        bg: "transparent",
        _vertical: {
          display: "none",
        },
      },
      _scrollbarTrack: {
        bg: "transparent",
      },
      _scrollbarThumb: {
        bg: "sd.reference.color.scale.blue.200",
        border: "3px solid transparent",
        borderRadius: 10,
        backgroundClip: "content-box",
      },
    },
  },
});

export function Root({
  children,
  className,
  ref,
  ...props
}: {
  children: ReactNode;
  className?: string;
  ref?: React.Ref<HTMLDivElement>;
}) {
  const classes = tableRootStyles();

  return (
    <div className={cx(classes.container, className)} ref={ref}>
      <table role="table" className={classes.table} {...props}>
        {children}
      </table>
    </div>
  );
}

export default memo(Root);
