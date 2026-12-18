/**
 * @license CC0-1.0
 * Copyright (c) 2021 Community for NL Design System
 */
import clsx from 'clsx';
import React, { useCallback, useEffect, useId, useState } from 'react';
import { Button } from '@nl-rvo/react-button';
import { Icon } from '@nl-rvo/react-icon';
import { SortAscendingIcon, SortDefaultIcon, SortDescendingIcon } from './icons';
import validateHTML from '../../../../packages/component-library-react/src/utils/validateHTML';
import '@nl-rvo/css-table/table.css';
import { ITableProps } from './Table.types';

// A row with the index it has in `rows`, so its details stay with it after sorting
interface IIndexedRow {
  cells: string[];
  index: number;
}

const toIndexedRows = (rows: string[][]): IIndexedRow[] => rows.map((cells, index) => ({ cells, index }));

const sortData = (
  rows: IIndexedRow[],
  columnIndex: number,
  direction: 'ASC' | 'DESC' | '',
  type?: string,
): IIndexedRow[] => {
  if (!direction) return rows;

  return [...rows].sort((a, b) => {
    const aValue = a.cells[columnIndex];
    const bValue = b.cells[columnIndex];

    if (type === 'numeric') {
      const aNum = parseFloat(aValue);
      const bNum = parseFloat(bValue);
      return direction === 'ASC' ? aNum - bNum : bNum - aNum;
    }

    return direction === 'ASC' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
  });
};

// The name of a row for the button that expands it: the text of its first cell, without HTML
const getRowName = (cells: string[]) => (cells[0] || '').replace(/<[^>]*>/g, '').trim();

export const Table: React.FC<ITableProps & React.HTMLAttributes<HTMLDivElement>> = ({
  description,
  columns,
  rows,
  rowDetails,
  onSort,
  ...rootElementProps
}: ITableProps) => {
  const [internalColumns, setInternalColumns] = useState(columns);
  const [internalRows, setInternalRows] = useState(() => toIndexedRows(rows));
  const [expandedRows, setExpandedRows] = useState<Set<number>>(() => new Set());
  const detailsIdPrefix = useId();
  const hasRowDetails = !!rowDetails && rowDetails.some((details) => details !== undefined && details !== null);

  useEffect(() => {
    setInternalColumns(columns);
    setInternalRows(toIndexedRows(rows));
  }, [columns, rows]);

  const handleSort = useCallback(
    (columnIndex: number) => {
      const newColumns = [...internalColumns];
      const currentDirection = newColumns[columnIndex].sortDirection || '';
      const newDirection: 'ASC' | 'DESC' = currentDirection === 'ASC' ? 'DESC' : 'ASC';

      // Reset all other columns
      newColumns.forEach((col, i) => {
        if (i !== columnIndex) {
          col.sortDirection = undefined;
        }
      });

      newColumns[columnIndex].sortDirection = newDirection;
      setInternalColumns(newColumns);
      setInternalRows(sortData(toIndexedRows(rows), columnIndex, newDirection, columns[columnIndex].type));
      onSort?.(columnIndex, newDirection);
    },
    [internalColumns, rows, columns, onSort],
  );

  const toggleRow = (rowIndex: number) =>
    setExpandedRows((current) => {
      const next = new Set(current);
      if (next.has(rowIndex)) {
        next.delete(rowIndex);
      } else {
        next.add(rowIndex);
      }
      return next;
    });

  return (
    <div className="rvo-table--responsive" {...rootElementProps}>
      <table className="rvo-table">
        {description && <caption className="rvo-caption">{description}</caption>}
        <thead className="rvo-table-head">
          <tr className="rvo-table-row">
            {hasRowDetails && (
              <th scope="col" className="rvo-table-header rvo-table-header--expand" aria-label="Details" />
            )}
            {internalColumns.map((column, index) => {
              const sortValue = column.sortDirection === 'ASC' ? 'ascending' : 'descending';

              return (
                <th
                  key={index}
                  scope="col"
                  className={clsx(
                    'rvo-table-header',
                    column.sortable && 'rvo-table-header--sortable',
                    column.type === 'numeric' && 'rvo-table-header--numeric',
                    (column.sortDirection === 'ASC' || column.sortDirection === 'DESC') &&
                      'rvo-table-header--active-sort',
                    column.size && `rvo-table-header--${column.size}`,
                  )}
                  aria-sort={sortValue || 'none'}
                >
                  <button
                    className={clsx(
                      'rvo-table-header__sortable-container',
                      column.type === 'numeric' && 'rvo-table-header__sortable-container--numeric',
                    )}
                    type="button"
                    data-index={index}
                    onClick={column.sortable ? () => handleSort(index) : undefined}
                  >
                    {column.label}
                    {column.sortable && column.sortDirection === 'ASC' && (
                      <SortAscendingIcon className="rvo-table-header__sorting-icon" />
                    )}
                    {column.sortable && column.sortDirection === 'DESC' && (
                      <SortDescendingIcon className="rvo-table-header__sorting-icon" />
                    )}
                    {column.sortable && column.sortDirection === undefined && (
                      <SortDefaultIcon className="rvo-table-header__sorting-icon" />
                    )}
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody className="rvo-table-body">
          {internalRows.map(({ cells, index: rowIndex }) => {
            const details = rowDetails?.[rowIndex];
            const hasDetails = details !== undefined && details !== null;
            const isExpanded = hasDetails && expandedRows.has(rowIndex);
            const detailsId = `${detailsIdPrefix}-details-${rowIndex}`;

            return (
              <React.Fragment key={rowIndex}>
                <tr className={clsx('rvo-table-row', isExpanded && 'rvo-table-row--expanded')}>
                  {hasRowDetails && (
                    <td className="rvo-table-cell rvo-table-cell--expand">
                      {hasDetails && (
                        <Button
                          kind="tertiary"
                          size="xs"
                          aria-label={`Details van ${getRowName(cells)}`}
                          aria-expanded={isExpanded}
                          aria-controls={detailsId}
                          onClick={() => toggleRow(rowIndex)}
                        >
                          {/* The same chevrons as the accordion; the tertiary button makes them hemelblauw */}
                          <Icon icon={isExpanded ? 'delta-omhoog' : 'delta-omlaag'} size="md" />
                        </Button>
                      )}
                    </td>
                  )}
                  {internalColumns.map((column, columnIndex) => {
                    const cellValue = cells[columnIndex];
                    const cellClassNames = clsx(
                      'rvo-table-cell',
                      column.type === 'numeric' && 'rvo-table-cell--numeric',
                    );

                    let cellMarkup = (
                      <td key={columnIndex} className={cellClassNames}>
                        {cellValue}
                      </td>
                    );

                    if (typeof cellValue === 'string' && cellValue.length && validateHTML(cellValue)) {
                      cellMarkup = (
                        <td
                          key={columnIndex}
                          className={cellClassNames}
                          dangerouslySetInnerHTML={{ __html: cellValue }}
                        />
                      );
                    }

                    return cellMarkup;
                  })}
                </tr>
                {hasDetails && (
                  <tr id={detailsId} className="rvo-table-row rvo-table-row--details" hidden={!isExpanded}>
                    <td className="rvo-table-cell" colSpan={internalColumns.length + 1}>
                      {details}
                    </td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
