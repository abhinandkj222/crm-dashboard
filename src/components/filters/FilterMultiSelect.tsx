import { ChevronDown, X } from 'lucide-react';

type FilterMultiSelectProps = {
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
};

const companies = [
  'Acme Corp',
  'Globex',
  'Stark Industries',
  'Wayne Enterprises',
  'Oscorp',
];

export default function FilterMultiSelect({
  selected,
  setSelected,
}: FilterMultiSelectProps) {
  const handleChange = (value: string) => {
    if (value === '') return;

    if (!selected.includes(value)) {
      setSelected([...selected, value]);
    }
  };

  const removeCompany = (company: string) => {
    setSelected(selected.filter((item) => item !== company));
  };

  return (
    <div className="space-y-3">
      {/* Selected Companies + Dropdown */}
      <div className="rounded-lg border border-slate-700 bg-slate-950 p-2">
        <div className="mb-2 flex flex-wrap gap-2">
          {selected.map((company) => (
            <div
              key={company}
              className="flex items-center gap-1 rounded-md border border-slate-600 bg-slate-800 px-2.5 py-1 text-xs text-slate-200"
            >
              <span>{company}</span>

              <button
                type="button"
                onClick={() => removeCompany(company)}
                className="text-slate-400 hover:text-white"
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>

        <div className="relative">
          <select
            defaultValue=""
            onChange={(e) => handleChange(e.target.value)}
            className="w-full appearance-none border-0 bg-transparent py-1 pr-8 text-sm text-slate-400 outline-none"
          >
            <option value="">Add company...</option>

            {companies
              .filter((company) => !selected.includes(company))
              .map((company) => (
                <option key={company} value={company}>
                  {company}
                </option>
              ))}
          </select>

          <ChevronDown
            size={16}
            className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-slate-500"
          />
        </div>
      </div>
    </div>
  );
}
