import { memo } from "react";
import { cva, cx, RecipeVariantProps } from "../../../../styled-system/css";

const tableHeaderResizerStyle = cva({
  base: {
    position: "absolute",
    left: "100%",
    top: "calc(50% - 40%)",
    height: "80%",
    width: "1px",
    cursor: "col-resize",
    userSelect: "none",
    touchAction: "none",
    zIndex: 1000,
    background: "sd.system.color.component.outline",
    _hover: {
      left: "calc(100% - 2px)",
      width: "5px",
      opacity: 1,
      background: "sd.reference.color.scale.gray.200",
    },
    _active: {
      left: "calc(100% - 2px)",
      width: "5px",
      opacity: 1,
      background: "sd.reference.color.scale.blue.200",
    },
  },
  variants: {
    styleType: {
      default: {},
      last: {
        left: "auto",
        right: 0,
      },
    },
  },
  defaultVariants: {
    styleType: "default",
  },
});

export type ResizerProps = React.ComponentProps<"div"> &
  RecipeVariantProps<typeof tableHeaderResizerStyle> & {
    onResize?: (event: React.MouseEvent | React.TouchEvent) => void;
    onReset?: () => void;
  };

export const Resizer = (props: ResizerProps) => {
  const [variantProps, elementProps] =
    tableHeaderResizerStyle.splitVariantProps(props);
  const { onResize, onReset, ...restProps } = elementProps;
  return (
    <div
      title="ドラッグでサイズ変更 / ダブルクリックで自動調整"
      onDoubleClick={onReset}
      onMouseDown={onResize}
      onTouchStart={onResize}
      className={cx(tableHeaderResizerStyle(variantProps))}
      {...restProps}
    />
  );
};

export default memo(Resizer);
