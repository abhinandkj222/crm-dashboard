import { Search } from 'lucide-react';

type CustomerToolbarProps = {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  status: string;
  setStatus: React.Dispatch<React.SetStateAction<string>>;
  company: string;
  setCompany: React.Dispatch<React.SetStateAction<string>>;
  sortBy: string;
  setSortBy: React.Dispatch<React.SetStateAction<string>>;
  activeFilterCount: number;
  onOpenFilters: () => void;
  onAddCustomer: () => void;
};

export default function CustomerToolbar({
  search,
  setSearch,
  status,
  setStatus,
  company,
  setCompany,
  sortBy,
  setSortBy,
  onOpenFilters,
  activeFilterCount,
  onAddCustomer,
}: CustomerToolbarProps) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-4 shadow-lg">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customers..."
            className="h-11 w-full rounded-lg border border-slate-700 bg-slate-950 pl-10 pr-4 text-white outline-none transition focus:border-blue-500"
          />
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:w-auto">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="h-11 rounded-lg border border-slate-700 bg-slate-950 px-3 text-white outline-none focus:border-blue-500"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <select
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="h-11 rounded-lg border border-slate-700 bg-slate-950 px-3 text-white outline-none focus:border-blue-500"
          >
            <option value="All">All Companies</option>
            <option value="Acme Corp">Acme Corp</option>
            <option value="Globex">Globex</option>
            <option value="Stark Industries">Stark Industries</option>
            <option value="Wayne Enterprises">Wayne Enterprises</option>
            <option value="Oscorp">Oscorp</option>
          </select>

          <button
            onClick={onOpenFilters}
            className="h-11 rounded-lg border border-slate-700 px-5 font-medium text-white transition hover:bg-slate-800"
          >
            {activeFilterCount > 0
              ? `Filters (${activeFilterCount})`
              : 'Filters'}
          </button>

          <button
            onClick={onAddCustomer}
            className="h-11 rounded-lg bg-blue-600 px-5 font-medium text-white transition hover:bg-blue-700"
          >
            Add Customer
          </button>
        </div>
      </div>
    </div>
  );
}
