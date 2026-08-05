type FilterChipProps = {
  label: string;
  onRemove: () => void;
};

export default function FilterChip({ label, onRemove }: FilterChipProps) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-3 py-1 text-sm font-medium text-white">
      <span>{label}</span>

      <button
        type="button"
        onClick={onRemove}
        className="flex h-5 w-5 items-center justify-center rounded-full transition hover:bg-blue-700"
        aria-label={`Remove ${label}`}
      >
        ✕
      </button>
    </div>
  );
}
