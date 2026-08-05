type FilterFooterProps = {
  onClear?: () => void;
  onApply?: () => void;
};

export default function FilterFooter({ onClear, onApply }: FilterFooterProps) {
  return (
    <div className="sticky bottom-0 border-t border-slate-800 bg-slate-900 p-5">
      <div className="flex gap-3">
        <button
          type="button"
          onClick={onClear}
          className="flex-1 rounded-lg border border-slate-700 px-4 py-2.5 font-medium text-white transition hover:bg-slate-800"
        >
          Clear All
        </button>

        <button
          type="button"
          onClick={onApply}
          className="flex-1 rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white transition hover:bg-blue-700"
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
}
