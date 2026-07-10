import React from 'react';

export interface Column<T> {
  accessor: keyof T;
  header: string;
}

export interface DataTableProps<T> {
  rows: T[];
  columns: Column<T>[];
}

export function DataTable<T>({ rows, columns }: DataTableProps<T>) {
  return (
    <table className="data-table">
      <thead>
        <tr>
          {columns.map((col, index) => (
            <th key={index}>{col.header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {columns.map((col, colIndex) => (
              <td key={colIndex}>{String(row[col.accessor])}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
