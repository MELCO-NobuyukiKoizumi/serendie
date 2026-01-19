import {
  HeaderGroup,
  Header,
  flexRender,
  ColumnResizeDirection,
} from "@tanstack/react-table";
import { DataTable } from "..";
import { css } from "../../../../styled-system/css";

export interface HeaderRowProps<TData> {
  headerGroup: HeaderGroup<TData>;
  enableRowSelection?: boolean;
  table: {
    getIsAllRowsSelected: () => boolean;
    getIsSomeRowsSelected: () => boolean;
    getToggleAllRowsSelectedHandler: () => (event: unknown) => void;
    getState: () => { columnSizingInfo: { deltaOffset: number | null } };
    options: { columnResizeDirection?: ColumnResizeDirection };
  };
}

export function HeaderRow<TData>({
  headerGroup,
  enableRowSelection,
  table,
}: HeaderRowProps<TData>) {
  return (
    <DataTable.Tr key={headerGroup.id} style={{ position: "relative" }}>
      {enableRowSelection && (
        <DataTable.HeaderCheckbox
          checked={
            table.getIsSomeRowsSelected()
              ? "indeterminate"
              : table.getIsAllRowsSelected()
                ? true
                : false
          }
          onChange={table.getToggleAllRowsSelectedHandler()}
          value="select-all"
          className={css({
            verticalAlign: "middle",
          })}
        />
      )}
      {headerGroup.headers.map((header: Header<TData, unknown>) => {
        const canSort = header.column.getCanSort();
        const sortDirection = header.column.getIsSorted();
        const isFirstColumn = header.column.getIsFirstColumn();
        const isLastColumn = header.column.getIsLastColumn();
        return (
          <DataTable.HeaderCell
            key={header.id}
            sortable={canSort}
            sortDirection={sortDirection}
            onSort={() => header.column.toggleSorting()}
            isFirstColumn={isFirstColumn}
            isLastColumn={isLastColumn}
            enableRowSelection={enableRowSelection}
            onResize={header.getResizeHandler()}
            onReset={() => header.column.resetSize()}
            {...{
              colSpan: header.colSpan,
              style: { width: header.getSize() },
            }}
          >
            {flexRender(header.column.columnDef.header, header.getContext())}
          </DataTable.HeaderCell>
        );
      })}
    </DataTable.Tr>
  );
}
