import type { ReactNode } from 'react';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

export type DataTableColumn<T> = {
  key: string;
  header: string;
  className?: string;
  cell: (row: T, index: number) => ReactNode;
};

type DataTableProps<T> = {
  columns: DataTableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  onRowClick?: (row: T) => void;
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
};

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  onRowClick,
  emptyTitle = 'Nothing here yet',
  emptyDescription,
  className,
}: DataTableProps<T>) {
  const empty = (
    <div className="px-3 py-12 text-center">
      <p className="font-semibold text-ash-grey-800">{emptyTitle}</p>
      {emptyDescription ? <p className="mt-1 text-sm text-ash-grey-500">{emptyDescription}</p> : null}
    </div>
  );

  return (
    <div className={className}>
      {/* Under 768 px: stacked cards, no horizontal scroll (M3). */}
      <div className="space-y-3 md:hidden">
        {rows.length === 0
          ? empty
          : rows.map((row, index) => (
              <Card
                key={rowKey(row)}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={cn('p-4', onRowClick && 'cursor-pointer')}>
                <dl className="space-y-2 text-sm">
                  {columns.map((col) => (
                    <div key={col.key} className="flex items-start justify-between gap-3">
                      <dt className="shrink-0 text-[11px] font-semibold uppercase tracking-wide text-ash-grey-500">
                        {col.header}
                      </dt>
                      <dd className="min-w-0 break-words text-right text-ash-grey-800">
                        {col.cell(row, index)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Card>
            ))}
      </div>
      <div className="hidden overflow-x-auto md:block">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className={cn(
                  'border-b border-ash-grey-200 px-3 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-ash-grey-500',
                  col.className,
                )}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-3 py-12 text-center">
                <p className="font-semibold text-ash-grey-800">{emptyTitle}</p>
                {emptyDescription ? (
                  <p className="mt-1 text-sm text-ash-grey-500">{emptyDescription}</p>
                ) : null}
              </td>
            </tr>
          ) : (
            rows.map((row, index) => (
              <tr
                key={rowKey(row)}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={cn(
                  'border-b border-ash-grey-100 last:border-b-0',
                  onRowClick && 'cursor-pointer transition-colors hover:bg-cinnamon-wood-50/60',
                )}>
                {columns.map((col) => (
                  <td key={col.key} className={cn('px-3 py-3 align-middle text-ash-grey-800', col.className)}>
                    {col.cell(row, index)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
      </div>
    </div>
  );
}
