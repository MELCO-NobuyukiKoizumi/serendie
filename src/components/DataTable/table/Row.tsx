import { flexRender, Cell } from "@tanstack/react-table";
import { DataTable } from "..";
import { cva } from "../../../../styled-system/css";
import { CellType } from "./BodyCell";
import { memo } from "react";

const rowStyle = cva({
  base: {
    _hover: {
      _after: {
        content: "''",
        position: "absolute",
        top: 0,
        left: 0,
        pointerEvents: "none",
        w: "100%",
        h: "100%",
        bg: "sd.system.color.interaction.hoveredVariant",
        zIndex: 1,
      },
    },
  },
  variants: {
    state: {
      selected: {
        base: {
          _after: {
            content: "''",
            position: "absolute",
            top: 0,
            left: 0,
            pointerEvents: "none",
            w: "100%",
            h: "100%",
            bg: "sd.system.color.component.inversePrimary",
            zIndex: 1,
            mixBlendMode: "multiply",
          },
          _hover: {
            _after: {
              content: "''",
              position: "absolute",
              top: 0,
              left: 0,
              pointerEvents: "none",
              w: "100%",
              h: "100%",
              bg: "color-mix(in srgb, token(colors.sd.system.color.component.inversePrimary) 95%, token(colors.sd.system.color.component.inverseSurface) 5%)",
              zIndex: 1,
              mixBlendMode: "multiply",
            },
          },
        },
      },
    },
  },
});

type DataTableRowProps<TData> = {
  rowId: string;
  isSelected: boolean;
  getToggleSelectedHandler?: (event: unknown) => void;
  cells: Cell<TData, unknown>[];
  enableRowSelection?: boolean;
};

export function Row<TData>(props: DataTableRowProps<TData>) {
  const {
    rowId,
    isSelected,
    getToggleSelectedHandler,
    cells,
    enableRowSelection,
  } = props;

  return (
    <DataTable.Tr
      className={rowStyle({
        state: isSelected ? "selected" : undefined,
      })}
    >
      {enableRowSelection && (
        <DataTable.BodyCheckbox
          checked={isSelected}
          onChange={getToggleSelectedHandler}
          value={rowId}
        />
      )}
      {cells.map((cell) => {
        const type = getCellType(cell);
        return (
          <DataTable.BodyCell
            key={cell.id}
            type={type}
            {...{
              style: {
                width: cell.column.getSize(),
                borderLeft:
                  "1px solid var(--colors-sd-system-color-component-outline)",
              },
            }}
          >
            {flexRender(cell.column.columnDef.cell, cell.getContext())}
          </DataTable.BodyCell>
        );
      })}
    </DataTable.Tr>
  );
}

function getCellType<TData>(cell: Cell<TData, unknown>): CellType | string {
  if (
    cell.column.columnDef.meta &&
    "getType" in cell.column.columnDef.meta &&
    typeof cell.column.columnDef.meta.getType === "function"
  ) {
    return cell.column.columnDef.meta.getType(cell.row.original);
  }
  return "default";
}

// カスタム比較関数
function areEqual<TData>(
  prev: DataTableRowProps<TData>,
  next: DataTableRowProps<TData>
): boolean {
  return (
    prev.rowId === next.rowId &&
    prev.isSelected === next.isSelected &&
    prev.cells.every((cell, index) => {
      const nextCell = next.cells[index];
      return cell.getValue() === nextCell.getValue();
    }) // cellsの内容が全て同じなら再レンダリングしない
  );
}

export default memo(Row, areEqual);
