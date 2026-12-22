import { HTMLAttributes, ReactNode } from 'react';

export interface ITableColumnProps extends HTMLAttributes<HTMLDivElement> {
  label: string;
  type?: 'numeric';
  sortable?: boolean;
  sortDirection?: 'ASC' | 'DESC';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  key?: string;
}

export interface ITableProps {
  description?: string;
  columns: ITableColumnProps[];
  rows: string[][];
  rowDetails?: ReactNode[];
  onSort?: (columnIndex: number, direction: 'ASC' | 'DESC' | '') => void;
}
