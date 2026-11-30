import React from 'react'

import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { useTranslation } from 'react-i18next';


const DisplayTable = ({ data, column }) => {
  const table = useReactTable({
    data,
    columns: column,
    getCoreRowModel: getCoreRowModel(),
  })

  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith('ar');



  return (
    <div dir={isArabic ? 'rtl' : 'ltr'} className="p-2">
      <table className='w-full py-0 px-0 border-collapse'>
        <thead className='bg-black text-white'>
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>

              {/* <th>Sr.No</th> */}
              <th>{t('table.srNo')}</th>

              {headerGroup.headers.map(header => (
                <th key={header.id} className='border whitespace-nowrap'>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className='text-center'>
          {table.getRowModel().rows.map((row, index) => (
            <tr key={row.id}>
              <th className='border px-2 border-gray-400 py-1'>{index + 1}</th>
              {row.getVisibleCells().map(cell => (
                <td key={cell.id} className='border px-2 border-gray-400 py-1 whitespace-nowrap'>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>

      </table>
      <div className="h-4" />

    </div>
  )
}

export default DisplayTable