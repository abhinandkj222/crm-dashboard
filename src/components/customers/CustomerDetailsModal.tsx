'use client';

import { X, Building2, Phone, Copy } from 'lucide-react';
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

type CustomerDetailsModalProps = {
  open: boolean;
  onClose: () => void;
  customer: any;
  onEdit: (customer: any) => void;
  onDelete: (id: number) => void;
};

export default function CustomerDetailsModal({
  open,
  onClose,
  customer,
  onEdit,
  onDelete,
}: CustomerDetailsModalProps) {
  if (!open || !customer) return null;

  const initials = customer.name
    ?.split(' ')
    .map((word: string) => word[0])
    .join('')
    .toUpperCase();

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-[101] flex items-center justify-center p-2 sm:p-4">
        <div className="flex max-h-[95vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-slate-700 bg-slate-900 shadow-2xl sm:rounded-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 px-4 py-4 sm:px-6 sm:py-5">
            <h2 className="text-xl font-semibold text-white sm:text-2xl">
              Customer Details
            </h2>

            <button
              onClick={onClose}
              className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
            >
              <X size={22} />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto">
            {/* Profile */}
            <div className="border-b border-slate-800 px-4 py-5 sm:px-6">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white sm:h-16 sm:w-16 sm:text-2xl">
                    {initials}
                  </div>

                  <div>
                    <h3 className="break-words text-xl font-semibold text-white sm:text-2xl">
                      {customer.name}
                    </h3>

                    <p className="text-slate-300">Customer</p>

                    <div className="mt-1 flex items-center gap-2 text-sm text-slate-400">
                      <Building2 size={16} />
                      <span className="break-words">{customer.company}</span>
                    </div>
                  </div>
                </div>

                <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
                  <AlertDialog>
                    <AlertDialogTrigger
                      render={
                        <button className="w-full rounded-lg bg-red-600 px-4 py-2 text-white transition hover:bg-red-700 sm:w-auto">
                          Delete
                        </button>
                      }
                    />

                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Customer?</AlertDialogTitle>

                        <AlertDialogDescription>
                          This action cannot be undone. This will permanently
                          delete <b>{customer.name}</b>.
                        </AlertDialogDescription>
                      </AlertDialogHeader>

                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>

                        <AlertDialogAction
                          onClick={() => {
                            onDelete(customer.id);
                            onClose();
                          }}
                          className="bg-red-600 hover:bg-red-700"
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                  <button
                    onClick={() => onEdit(customer)}
                    className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 sm:w-auto"
                  >
                    Edit Customer
                  </button>
                </div>
              </div>
            </div>
            {/* Body */}
            <div className="grid grid-cols-1 gap-6 px-4 py-5 sm:px-6 sm:py-6 lg:grid-cols-2">
              {/* Left */}
              <div className="space-y-8">
                <div>
                  <h4 className="mb-4 text-lg font-semibold text-white">
                    Contact Information
                  </h4>

                  <div className="space-y-5">
                    <div>
                      <p className="text-sm text-slate-400">Email</p>

                      <div className="mt-1 flex items-center justify-between gap-3">
                        <span className="break-all text-white">
                          {customer.email}
                        </span>

                        <Copy
                          size={16}
                          className="cursor-pointer text-slate-400 transition hover:text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-slate-400">Phone</p>

                      <div className="mt-1 flex items-center gap-2 text-white">
                        <Phone size={16} />
                        <span className="break-all">{customer.phone}</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="mb-2 text-lg font-semibold text-white">
                        Timeline
                      </h4>

                      <p className="text-sm text-slate-400">Last Contact</p>

                      <p className="mt-1 text-white">{customer.lastContact}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right */}
              <div>
                <h4 className="mb-4 text-lg font-semibold text-white">
                  Company & Status
                </h4>

                <div className="space-y-5">
                  <div>
                    <p className="text-sm text-slate-400">Company</p>

                    <p className="mt-1 break-words text-white">
                      {customer.company}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-400">Status</p>

                    <span
                      className={`mt-2 inline-flex rounded-md px-3 py-1 text-sm font-medium text-white ${
                        customer.status === 'Active'
                          ? 'bg-green-600'
                          : 'bg-red-600'
                      }`}
                    >
                      {customer.status}
                    </span>
                  </div>

                  <div>
                    <p className="text-sm text-slate-400">Customer ID</p>

                    <p className="mt-1 break-all text-lg font-semibold text-white sm:text-xl">
                      #{customer.id}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-400">Email</p>

                    <p className="mt-1 break-all text-white">
                      {customer.email}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-400">Phone</p>

                    <p className="mt-1 break-all text-white">
                      {customer.phone}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Notes */}
            <div className="border-t border-slate-800 bg-slate-950 px-4 py-5 sm:px-6">
              <h4 className="mb-4 text-lg font-semibold text-white">Notes</h4>

              <div className="rounded-xl border border-slate-700 bg-slate-900 p-4">
                <p className="break-words leading-7 text-slate-300">
                  {customer.notes ? customer.notes : 'No notes available.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
