import { filterTemplates } from '@/constants/filterTemplates';

type FilterTemplatesProps = {
  onSelectTemplate: (
    active: boolean,
    inactive: boolean,
    companies: string[],
  ) => void;
};

export default function FilterTemplates({
  onSelectTemplate,
}: FilterTemplatesProps) {
  return (
    <div className="space-y-2">
      {filterTemplates.map((template) => (
        <button
          key={template.id}
          type="button"
          onClick={() =>
            onSelectTemplate(
              template.activeStatus,
              template.inactiveStatus,
              template.companies,
            )
          }
          className="w-full rounded-lg border border-slate-700 px-3 py-2 text-left text-white transition hover:bg-slate-800"
        >
          {template.name}
        </button>
      ))}
    </div>
  );
}
