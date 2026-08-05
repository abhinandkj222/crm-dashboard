type FilterCheckboxProps = {
  label: string;
  checked?: boolean;
  onChange?: () => void;
};

export default function FilterCheckbox({
  label,
  checked = false,
  onChange,
}: FilterCheckboxProps) {
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-md py-1.5 transition-colors hover:bg-slate-800/50">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="
          h-4
          w-4
          rounded
          border
          border-slate-600
          bg-slate-900
          text-sky-500
          focus:ring-2
          focus:ring-sky-500
          focus:ring-offset-0
        "
      />

      <span className="text-sm font-medium text-slate-200">{label}</span>
    </label>
  );
}
