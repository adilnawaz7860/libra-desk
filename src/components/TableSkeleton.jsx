import React from 'react'
import { Skeleton } from './ui/skeleton';
import { TableCell , TableRow } from './ui/table';

const TableSkeleton = () => {
  return (
    <>
      {[...Array(5)].map((_, i) => (
        <TableRow key={i}>
          <TableCell className="px-4 py-2">
            <Skeleton className="h-5 w-24" />
          </TableCell>
          <TableCell className="px-4 py-2">
            <Skeleton className="h-5 w-32" />
          </TableCell>
          <TableCell className="px-4 py-2">
            <Skeleton className="h-5 w-20" />
          </TableCell>
          <TableCell className="px-4 py-2">
            <Skeleton className="h-5 w-40" />
          </TableCell>
          <TableCell className="px-4 py-2">
            <Skeleton className="h-6 w-16" />
          </TableCell>
          <TableCell className="px-4 py-2 text-right">
            <div className="flex gap-2 justify-end">
              <Skeleton className="h-8 w-8" />
              <Skeleton className="h-8 w-8" />
            </div>
          </TableCell>
        </TableRow>
      ))}
    </>
  );
};


export default TableSkeleton