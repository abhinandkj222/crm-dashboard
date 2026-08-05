'use client';

import { X, UserPlus, Pencil } from 'lucide-react';
import CustomerForm from './CustomerForm';
import { CustomerFormData } from '@/lib/customerSchema';

type AddCustomerModalProps = {
  open: boolean;
  onClose: () => void;
  onAddCustomer: (data: CustomerFormData) => void;
  customer?: any;
  isEdit?: boolean;
};

export default function AddCustomerModal({
  open,
  onClose,
  onAddCustomer,
  customer,
  isEdit = false,
}: AddCustomerModalProps) {
  if (!open) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 sm:p-6">
        <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 px-6 py-5">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600">
                {isEdit ? (
                  <Pencil size={24} className="text-white" />
                ) : (
                  <UserPlus size={24} className="text-white" />
                )}
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white">
                  {isEdit ? 'Edit Customer' : 'Add Customer'}
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  {isEdit
                    ? 'Update customer information'
                    : 'Create a new customer profile'}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6">
            <CustomerForm
              onCancel={onClose}
              onSubmit={onAddCustomer}
              customer={customer}
              isEdit={isEdit}
            />
          </div>
        </div>
      </div>
    </>
  );
}
