'use client';

import FilterSection from './FilterSection';
import FilterCheckbox from './FilterCheckbox';
import FilterMultiSelect from './FilterMultiSelect';
import SavedFilters from './SavedFilters';
import FilterTemplates from './FilterTemplates';
import { SavedFilter } from '@/types/savedFilter';
import DatePicker from '@/components/ui/DatePicker';

type FilterPanelProps = {
  isOpen: boolean;
  onClose: () => void;

  activeStatus: boolean;
  setActiveStatus: React.Dispatch<React.SetStateAction<boolean>>;

  inactiveStatus: boolean;
  setInactiveStatus: React.Dispatch<React.SetStateAction<boolean>>;

  fromDate: string;
  setFromDate: React.Dispatch<React.SetStateAction<string>>;

  toDate: string;
  setToDate: React.Dispatch<React.SetStateAction<string>>;
  phoneFilter: string;
  setPhoneFilter: React.Dispatch<React.SetStateAction<string>>;
  emailFilter: string;
  setEmailFilter: React.Dispatch<React.SetStateAction<string>>;

  selectedCompanies: string[];
  setSelectedCompanies: React.Dispatch<React.SetStateAction<string[]>>;
  clearAllFilters: () => void;
  applyFilters: () => void;
  applyTemplate: (
    active: boolean,
    inactive: boolean,
    companies: string[],
  ) => void;

  filterName: string;
  setFilterName: React.Dispatch<React.SetStateAction<string>>;

  savedFilters: SavedFilter[];

  saveCurrentFilter: () => void;

  applySavedFilter: (filter: SavedFilter) => void;
};

export default function FilterPanel({
  isOpen,
  onClose,
  activeStatus,
  setActiveStatus,
  inactiveStatus,
  setInactiveStatus,
  selectedCompanies,
  setSelectedCompanies,
  fromDate,
  setFromDate,
  toDate,
  setToDate,
  phoneFilter,
  setPhoneFilter,
  emailFilter,
  setEmailFilter,
  clearAllFilters,
  applyFilters,
  applyTemplate,
  filterName,
  setFilterName,

  savedFilters,

  saveCurrentFilter,

  applySavedFilter,
}: FilterPanelProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
      />

      {/* Sidebar */}
      <aside className="fixed right-0 top-0 z-50 h-screen w-full max-w-md bg-slate-900 shadow-2xl border-l border-slate-800 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <h2 className="text-xl font-semibold text-white">Filters</h2>

          <button
            onClick={onClose}
            className="rounded-md p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6">
          {/* Save Filter */}
          <div className="space-y-3">
            <input
              type="text"
              value={filterName}
              onChange={(e) => setFilterName(e.target.value)}
              placeholder="Filter name"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white outline-none focus:border-blue-500"
            />

            <button
              onClick={saveCurrentFilter}
              className="w-full rounded-lg border border-blue-500 py-2 text-white transition hover:bg-blue-600"
            >
              Save Filter
            </button>
          </div>

          {/* Status */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold text-white">Status</h3>

              <button
                onClick={clearAllFilters}
                className="text-sm text-slate-400 hover:text-white"
              >
                Clear All
              </button>
            </div>

            <div className="space-y-2">
              <FilterCheckbox
                label="Active Customers"
                checked={activeStatus}
                onChange={() => setActiveStatus(!activeStatus)}
              />

              <FilterCheckbox
                label="Inactive Customers"
                checked={inactiveStatus}
                onChange={() => setInactiveStatus(!inactiveStatus)}
              />
            </div>
          </div>

          {/* Company */}
          <FilterSection title="Company">
            <FilterMultiSelect
              selected={selectedCompanies}
              setSelected={setSelectedCompanies}
            />
          </FilterSection>

          {/* Date */}
          <FilterSection title="Date Range (Last Contact)">
            <div className="grid grid-cols-2 gap-4">
              {/* From */}
              <div>
                <label className="mb-2 block text-xs font-medium text-slate-400">
                  From
                </label>

                <div className="relative">
                  <DatePicker value={fromDate} onChange={setFromDate} />
                </div>
              </div>

              {/* To */}
              <div>
                <label className="mb-2 block text-xs font-medium text-slate-400">
                  To
                </label>

                <div className="relative">
                  <DatePicker value={toDate} onChange={setToDate} />
                </div>
              </div>
            </div>
          </FilterSection>
          {/* Phone */}
          <FilterSection title="Phone Number">
            <input
              type="text"
              value={phoneFilter}
              onChange={(e) => setPhoneFilter(e.target.value)}
              placeholder="Search phone..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white outline-none focus:border-blue-500"
            />
          </FilterSection>

          {/* Email */}
          <FilterSection title="Email Contains">
            <input
              type="text"
              value={emailFilter}
              onChange={(e) => setEmailFilter(e.target.value)}
              placeholder="Search email..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white outline-none focus:border-blue-500"
            />
          </FilterSection>

          <button
            type="button"
            onClick={applyFilters}
            className="h-11 w-full rounded-lg bg-sky-500 text-sm font-semibold text-white transition hover:bg-sky-600"
          >
            Apply Filters
          </button>

          {/* Saved Filters */}
          <FilterSection title="Saved Filters">
            <SavedFilters
              savedFilters={savedFilters}
              onSelect={applySavedFilter}
            />
          </FilterSection>

          {/* Templates */}
          <FilterSection title="Filter Templates">
            <FilterTemplates onSelectTemplate={applyTemplate} />
          </FilterSection>
        </div>
      </aside>
    </>
  );
}
