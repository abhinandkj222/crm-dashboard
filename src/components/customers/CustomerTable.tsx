'use client';

import { useEffect } from 'react';
import CustomerRow from './CustomerRow';
import { exportCustomersToCSV } from '@/lib/exportCsv';

import { DndContext, closestCenter, DragEndEvent } from '@dnd-kit/core';

import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';

type CustomerTableProps = {
  customers: any[];
  search: string;
  status: string;
  activeStatus: boolean;
  inactiveStatus: boolean;
  selectedCompanies: string[];
  company: string;
  sortBy: string;
  currentPage: number;
  rowsPerPage: number;
  fromDate: string;
  toDate: string;
  phoneFilter: string;
  emailFilter: string;
  onEdit: (customer: any) => void;
  onDelete: (id: number) => void;
  onCustomerClick: (customer: any) => void;
  setTotalCustomers: React.Dispatch<React.SetStateAction<number>>;
  onReorder: (customers: any[]) => Promise<void>;
};

export default function CustomerTable({
  customers,
  search,
  status,
  activeStatus,
  inactiveStatus,
  selectedCompanies,
  company,
  currentPage,
  rowsPerPage,
  fromDate,
  toDate,
  phoneFilter,
  emailFilter,
  onEdit,
  onDelete,
  setTotalCustomers,
  onCustomerClick,
  onReorder,
}: CustomerTableProps) {
  const filteredCustomers = customers.filter((customer) => {
    const value = search.toLowerCase();

    const matchesSearch =
      customer.name.toLowerCase().includes(value) ||
      customer.email.toLowerCase().includes(value) ||
      customer.company.toLowerCase().includes(value);

    const matchesToolbarStatus = status === 'All' || customer.status === status;

    const matchesFilterStatus =
      (!activeStatus && !inactiveStatus) ||
      (activeStatus && customer.status === 'Active') ||
      (inactiveStatus && customer.status === 'Inactive');

    const matchesToolbarCompany =
      company === 'All' || customer.company === company;

    const matchesAdvancedCompany =
      selectedCompanies.length === 0 ||
      selectedCompanies.includes(customer.company);

    const customerDate = new Date(customer.lastContact);

    const matchesDate =
      (!fromDate || customerDate >= new Date(fromDate)) &&
      (!toDate || customerDate <= new Date(toDate));

    const matchesPhone =
      phoneFilter === '' ||
      customer.phone.toLowerCase().includes(phoneFilter.toLowerCase());

    const matchesEmail =
      emailFilter === '' ||
      customer.email.toLowerCase().includes(emailFilter.toLowerCase());

    return (
      matchesSearch &&
      matchesToolbarStatus &&
      matchesFilterStatus &&
      matchesToolbarCompany &&
      matchesAdvancedCompany &&
      matchesDate &&
      matchesPhone &&
      matchesEmail
    );
  });

  const handleExport = () => {
    exportCustomersToCSV(filteredCustomers);
  };

  useEffect(() => {
    setTotalCustomers(filteredCustomers.length);
  }, [filteredCustomers, setTotalCustomers]);
  const startIndex = (currentPage - 1) * rowsPerPage;

  const paginatedCustomers = filteredCustomers.slice(
    startIndex,
    startIndex + rowsPerPage,
  );
  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const oldIndex = customers.findIndex((c) => c.id === active.id);

    const newIndex = customers.findIndex((c) => c.id === over.id);

    const reordered = arrayMove(customers, oldIndex, newIndex);

    await onReorder(reordered);
  };

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext
        items={paginatedCustomers.map((customer) => customer.id)}
        strategy={verticalListSortingStrategy}
      >
        {' '}
        <div className="mb-4 flex justify-end">
          <button
            onClick={handleExport}
            className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
          >
            Export CSV
          </button>
        </div>
        <div className="overflow-hidden rounded-lg sm:rounded-xl border border-slate-800 bg-slate-900 shadow-lg">
          <div className="w-full overflow-x-auto rounded-xl">
            <table className="w-full min-w-[820px] text-left text-xs sm:text-sm lg:text-base text-white">
              <thead className="bg-slate-800">
                <tr>
                  <th className="w-12 px-3 py-4"></th>
                  <th className="px-3 py-3 sm:px-5 sm:py-4 font-semibold whitespace-nowrap">
                    Name
                  </th>

                  <th className="px-3 py-3 sm:px-5 sm:py-4 font-semibold whitespace-nowrap">
                    Email
                  </th>

                  <th className="px-3 py-3 sm:px-5 sm:py-4 font-semibold whitespace-nowrap">
                    Phone
                  </th>

                  <th className="px-3 py-3 sm:px-5 sm:py-4 font-semibold whitespace-nowrap">
                    Company
                  </th>

                  <th className="px-3 py-3 sm:px-5 sm:py-4 font-semibold whitespace-nowrap">
                    Status
                  </th>

                  <th className="px-3 py-3 sm:px-5 sm:py-4 font-semibold whitespace-nowrap">
                    Last Contact
                  </th>
                </tr>
              </thead>

              <tbody>
                {paginatedCustomers.map((customer) => (
                  <CustomerRow
                    key={customer.id}
                    customer={customer}
                    onClick={() => onCustomerClick(customer)}
                    onEdit={() => onEdit(customer)}
                    onDelete={() => onDelete(customer.id)}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SortableContext>
    </DndContext>
  );
}
