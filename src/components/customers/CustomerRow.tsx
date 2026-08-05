'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Pencil, Trash2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

type CustomerRowProps = {
  customer: {
    id: number;
    name: string;
    email: string;
    phone: string;
    company: string;
    status: string;
    lastContact: string;
  };
  onClick: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

export default function CustomerRow({
  customer,
  onClick,
  onEdit,
  onDelete,
}: CustomerRowProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: customer.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1,
  };

  return (
    <tr
      ref={setNodeRef}
      style={style}
      {...attributes}
      onClick={onClick}
      className="cursor-move border-b border-slate-800 transition-colors duration-200 hover:bg-slate-800/60"
    >
      <td className="px-3 py-4">
        <button
          {...listeners}
          onClick={(e) => e.stopPropagation()}
          className="cursor-grab active:cursor-grabbing text-slate-400 hover:text-white"
        >
          <GripVertical className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      </td>
      <td className="px-5 py-4 whitespace-nowrap font-medium text-white">
        {customer.name}
      </td>

      <td className="px-5 py-4 whitespace-nowrap text-slate-300">
        {customer.email}
      </td>

      <td className="px-5 py-4 whitespace-nowrap text-slate-300">
        {customer.phone}
      </td>

      <td className="px-5 py-4 whitespace-nowrap text-slate-300">
        {customer.company}
      </td>

      <td className="px-3 py-3 sm:px-5 sm:py-4 whitespace-nowrap">
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
            customer.status === 'Active'
              ? 'bg-green-500/20 text-green-400'
              : 'bg-red-500/20 text-red-400'
          }`}
        >
          {customer.status}
        </span>
      </td>

      <td className="px-5 py-4 whitespace-nowrap text-slate-300">
        {customer.lastContact}
      </td>
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit();
            }}
            className="text-slate-400 hover:text-blue-400"
          >
            <Pencil className="h-4 w-4" />
          </button>

          <AlertDialog>
            <AlertDialogTrigger
              render={
                <button
                  onClick={(e) => e.stopPropagation()}
                  className="text-slate-400 hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              }
            />

            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete Customer?</AlertDialogTitle>

                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete{' '}
                  <b>{customer.name}</b>.
                </AlertDialogDescription>
              </AlertDialogHeader>

              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>

                <AlertDialogAction
                  onClick={() => onDelete()}
                  className="bg-red-600 hover:bg-red-700"
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </td>
    </tr>
  );
}
