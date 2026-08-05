import { SavedFilter } from '@/types/savedFilter';
import { Bookmark } from 'lucide-react';

type SavedFiltersProps = {
  savedFilters: SavedFilter[];
  onSelect?: (filter: SavedFilter) => void;
};

export default function SavedFilters({
  savedFilters,
  onSelect,
}: SavedFiltersProps) {
  if (savedFilters.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-700 bg-slate-950 p-4 text-center">
        <Bookmark size={18} className="mx-auto mb-2 text-slate-500" />

        <p className="text-sm text-slate-400">No saved filters</p>

        <p className="mt-1 text-xs text-slate-500">
          Save your current filters to reuse them later.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {savedFilters.map((filter) => (
        <button
          key={filter.id}
          type="button"
          onClick={() => onSelect?.(filter)}
          className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-left transition hover:border-sky-500 hover:bg-slate-700"
        >
          <p className="font-medium text-white">{filter.name}</p>

          <p className="mt-1 text-xs text-slate-400">Click to apply</p>
        </button>
      ))}
    </div>
  );
}
