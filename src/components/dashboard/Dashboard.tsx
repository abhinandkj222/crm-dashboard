'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getCustomers,
  addCustomer,
  updateCustomer,
  deleteCustomer,
  reorderCustomers,
} from '@/lib/customerApi';
import { Users, UserCheck, UserX } from 'lucide-react';
import CustomerToolbar from '@/components/customers/CustomerToolbar';
import CustomerTable from '@/components/customers/CustomerTable';
import CustomerPagination from '@/components/customers/CustomerPagination';
import FilterPanel from '@/components/filters/FilterPanel';
import { SavedFilter } from '@/types/savedFilter';
import AddCustomerModal from '@/components/customers/AddCustomerModal';
import CustomerDetailsModal from '@/components/customers/CustomerDetailsModal';
import { CustomerFormData } from '@/lib/customerSchema';

export default function Dashboard() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [activeStatus, setActiveStatus] = useState(false);
  const [inactiveStatus, setInactiveStatus] = useState(false);
  const [company, setCompany] = useState('All');
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([]);
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [phoneFilter, setPhoneFilter] = useState('');
  const [emailFilter, setEmailFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalCustomers, setTotalCustomers] = useState(0);
  // Filter Sidebar
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [savedFilters, setSavedFilters] = useState<SavedFilter[]>([]);
  const [filterName, setFilterName] = useState('');
  const [isAddCustomerOpen, setIsAddCustomerOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<any>(null);
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const queryClient = useQueryClient();

  const {
    data: customerList = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['customers'],
    queryFn: getCustomers,
  });

  const addCustomerMutation = useMutation({
    mutationFn: addCustomer,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['customers'],
      });

      setIsAddCustomerOpen(false);
    },
  });

  const updateCustomerMutation = useMutation({
    mutationFn: updateCustomer,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['customers'],
      });

      setIsEditOpen(false);
    },
  });

  const deleteCustomerMutation = useMutation({
    mutationFn: deleteCustomer,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['customers'],
      });

      setIsDetailsOpen(false);
    },
  });

  const reorderCustomersMutation = useMutation({
    mutationFn: reorderCustomers,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['customers'],
      });
    },
  });

  const clearAllFilters = () => {
    setActiveStatus(false);
    setInactiveStatus(false);
    setSelectedCompanies([]);
    setFromDate('');
    setToDate('');
    setPhoneFilter('');
    setEmailFilter('');
  };

  const applyFilters = () => {
    setIsFilterOpen(false);
  };

  const activeFilterCount =
    (activeStatus ? 1 : 0) +
    (inactiveStatus ? 1 : 0) +
    (selectedCompanies.length > 0 ? 1 : 0) +
    (fromDate ? 1 : 0) +
    (toDate ? 1 : 0) +
    (phoneFilter ? 1 : 0) +
    (emailFilter ? 1 : 0);

  const applyTemplate = (
    active: boolean,
    inactive: boolean,
    companies: string[],
  ) => {
    setActiveStatus(active);
    setInactiveStatus(inactive);
    setSelectedCompanies(companies);
  };
  const saveCurrentFilter = () => {
    if (!filterName.trim()) return;

    const newFilter: SavedFilter = {
      id: Date.now(),
      name: filterName,
      activeStatus,
      inactiveStatus,
      selectedCompanies,
      fromDate,
      toDate,
      phoneFilter,
      emailFilter,
    };

    setSavedFilters((prev) => [...prev, newFilter]);

    setFilterName('');
  };

  const applySavedFilter = (filter: SavedFilter) => {
    setActiveStatus(filter.activeStatus);
    setInactiveStatus(filter.inactiveStatus);

    setSelectedCompanies(filter.selectedCompanies);

    setFromDate(filter.fromDate);
    setToDate(filter.toDate);

    setPhoneFilter(filter.phoneFilter);
    setEmailFilter(filter.emailFilter);
  };
  const handleAddCustomer = async (data: CustomerFormData) => {
    await addCustomerMutation.mutateAsync(data);
  };
  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-blue-500"></div>
          <p className="text-white">Loading customers...</p>
        </div>
      </main>
    );
  }

  if (isError) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950">
        <div className="rounded-xl border border-red-500 bg-slate-900 p-6 text-center">
          <h2 className="text-xl font-bold text-red-500">
            Failed to load customers
          </h2>

          <p className="mt-2 text-slate-300">{(error as Error).message}</p>

          <button
            onClick={() => window.location.reload()}
            className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </main>
    );
  }
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          {/* Total Customers */}
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Total Customers</p>

                <h2 className="mt-2 text-3xl font-bold text-white">
                  {customerList.length}
                </h2>
              </div>

              <div className="rounded-lg bg-blue-500/20 p-3">
                <Users className="h-7 w-7 text-blue-400" />
              </div>
            </div>
          </div>

          {/* Active Customers */}
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Active Customers</p>

                <h2 className="mt-2 text-3xl font-bold text-green-400">
                  {
                    customerList.filter((c: any) => c.status === 'Active')
                      .length
                  }
                </h2>
              </div>

              <div className="rounded-lg bg-green-500/20 p-3">
                <UserCheck className="h-7 w-7 text-green-400" />
              </div>
            </div>
          </div>

          {/* Inactive Customers */}
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Inactive Customers</p>

                <h2 className="mt-2 text-3xl font-bold text-red-400">
                  {
                    customerList.filter((c: any) => c.status === 'Inactive')
                      .length
                  }
                </h2>
              </div>

              <div className="rounded-lg bg-red-500/20 p-3">
                <UserX className="h-7 w-7 text-red-400" />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <CustomerToolbar
            search={search}
            setSearch={setSearch}
            status={status}
            setStatus={setStatus}
            company={company}
            setCompany={setCompany}
            sortBy={sortBy}
            setSortBy={setSortBy}
            activeFilterCount={activeFilterCount}
            onOpenFilters={() => setIsFilterOpen(true)}
            onAddCustomer={() => setIsAddCustomerOpen(true)}
          />

          <CustomerTable
            search={search}
            status={status}
            activeStatus={activeStatus}
            inactiveStatus={inactiveStatus}
            selectedCompanies={selectedCompanies}
            company={company}
            sortBy={sortBy}
            currentPage={currentPage}
            rowsPerPage={rowsPerPage}
            setTotalCustomers={setTotalCustomers}
            fromDate={fromDate}
            toDate={toDate}
            phoneFilter={phoneFilter}
            emailFilter={emailFilter}
            onCustomerClick={(customer) => {
              setSelectedCustomer(customer);
              setIsDetailsOpen(true);
            }}
            customers={customerList}
            onReorder={async (customers) => {
              await reorderCustomersMutation.mutateAsync(customers);
            }}
            onEdit={(customer) => {
              setEditingCustomer(customer);
              setIsEditOpen(true);
            }}
            onDelete={async (id) => {
              await deleteCustomerMutation.mutateAsync(id);
            }}
          />

          <CustomerPagination
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            rowsPerPage={rowsPerPage}
            setRowsPerPage={setRowsPerPage}
            totalCustomers={totalCustomers}
          />

          <FilterPanel
            isOpen={isFilterOpen}
            onClose={() => setIsFilterOpen(false)}
            activeStatus={activeStatus}
            setActiveStatus={setActiveStatus}
            inactiveStatus={inactiveStatus}
            setInactiveStatus={setInactiveStatus}
            selectedCompanies={selectedCompanies}
            setSelectedCompanies={setSelectedCompanies}
            fromDate={fromDate}
            setFromDate={setFromDate}
            toDate={toDate}
            setToDate={setToDate}
            phoneFilter={phoneFilter}
            setPhoneFilter={setPhoneFilter}
            emailFilter={emailFilter}
            setEmailFilter={setEmailFilter}
            clearAllFilters={clearAllFilters}
            applyFilters={applyFilters}
            applyTemplate={applyTemplate}
            filterName={filterName}
            setFilterName={setFilterName}
            savedFilters={savedFilters}
            saveCurrentFilter={saveCurrentFilter}
            applySavedFilter={applySavedFilter}
          />

          <CustomerDetailsModal
            open={isDetailsOpen}
            onClose={() => setIsDetailsOpen(false)}
            customer={selectedCustomer}
            onEdit={(customer) => {
              setEditingCustomer(customer);
              setIsDetailsOpen(false);
              setIsEditOpen(true);
            }}
            onDelete={async (id) => {
              await deleteCustomerMutation.mutateAsync(id);
            }}
          />

          <AddCustomerModal
            open={isAddCustomerOpen || isEditOpen}
            onClose={() => {
              setIsAddCustomerOpen(false);
              setIsEditOpen(false);
              setEditingCustomer(null);
            }}
            customer={editingCustomer}
            isEdit={isEditOpen}
            onAddCustomer={async (data) => {
              if (isEditOpen) {
                await updateCustomerMutation.mutateAsync({
                  ...editingCustomer,
                  ...data,
                });
              } else {
                await handleAddCustomer(data);
              }
            }}
          />
        </div>
      </div>
    </main>
  );
}
