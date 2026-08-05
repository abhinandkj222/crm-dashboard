'use client';

import { useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { customerSchema, CustomerFormData } from '@/lib/customerSchema';
import { toast } from 'sonner';
import { CheckCircle2 } from 'lucide-react';
import DatePicker from '@/components/ui/DatePicker';
import { useForm, Controller } from 'react-hook-form';

type CustomerFormProps = {
  onCancel: () => void;
  onSubmit: (data: CustomerFormData) => void;
  customer?: any;
  isEdit?: boolean;
};

export default function CustomerForm({
  onCancel,
  onSubmit,
  customer,
  isEdit = false,
}: CustomerFormProps) {
  const {
    control,
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting, isValid },
  } = useForm<CustomerFormData>({
    resolver: zodResolver(customerSchema),
    defaultValues: customer
      ? {
          ...customer,
          status:
            customer.status === 'Active'
              ? 'Active Customer'
              : 'Inactive Customer',
        }
      : {
          name: '',
          email: '',
          phone: '',
          company: '',
          status: 'Active Customer',
          lastContact: '',
          notes: '',
        },
    mode: 'onChange',
  });

  const values = watch();
  useEffect(() => {
    if (customer) {
      reset({
        ...customer,
        status:
          customer.status === 'Active'
            ? 'Active Customer'
            : 'Inactive Customer',
      });
    }
  }, [customer, reset]);
  const inputClass =
    'h-11 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500';

  return (
    <form
      onSubmit={handleSubmit(async (data) => {
        await onSubmit(data);

        toast.success(
          isEdit
            ? 'Customer updated successfully'
            : 'Customer added successfully',
        );
      })}
      className="space-y-6"
    >
      {/* Name */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-300">
          Name <span className="text-red-500">*</span>
        </label>

        <div className="relative">
          <input
            type="text"
            {...register('name')}
            className={`${inputClass} pr-10 ${
              errors.name ? 'border-red-500' : ''
            }`}
          />

          {values.name && !errors.name && (
            <CheckCircle2
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500"
            />
          )}
        </div>

        {errors.name && (
          <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-300">
          Email <span className="text-red-500">*</span>
        </label>

        <div className="relative">
          <input
            type="email"
            {...register('email')}
            className={`${inputClass} pr-10 ${
              errors.email ? 'border-red-500' : ''
            }`}
          />

          {values.email && !errors.email && (
            <CheckCircle2
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500"
            />
          )}
        </div>

        {errors.email && (
          <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
        )}
      </div>

      {/* Phone */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-300">
          Phone <span className="text-red-500">*</span>
        </label>

        <div className="relative">
          <input
            type="text"
            {...register('phone')}
            className={`${inputClass} pr-10 ${
              errors.phone ? 'border-red-500' : ''
            }`}
          />

          {values.phone && !errors.phone && (
            <CheckCircle2
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500"
            />
          )}
        </div>

        {errors.phone && (
          <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>
        )}
      </div>

      {/* Company */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-300">
          Company <span className="text-red-500">*</span>
        </label>

        <select
          {...register('company')}
          className={`${inputClass} ${errors.company ? 'border-red-500' : ''}`}
        >
          <option value="">Select Company</option>
          <option value="Acme Corp">Acme Corp</option>
          <option value="Globex">Globex</option>
          <option value="Stark Industries">Stark Industries</option>
          <option value="Wayne Enterprises">Wayne Enterprises</option>
          <option value="Oscorp">Oscorp</option>
        </select>

        {errors.company && (
          <p className="mt-1 text-sm text-red-500">{errors.company.message}</p>
        )}
      </div>

      {/* Status + Last Contact */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Status
          </label>

          <select
            {...register('status')}
            className={`${inputClass} ${errors.status ? 'border-red-500' : ''}`}
          >
            <option value="Active Customer">Active Customer</option>
            <option value="Inactive Customer">Inactive Customer</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Last Contact
          </label>

          <Controller
            name="lastContact"
            control={control}
            render={({ field }) => (
              <DatePicker value={field.value || ''} onChange={field.onChange} />
            )}
          />

          {errors.lastContact && (
            <p className="mt-1 text-sm text-red-500">
              {errors.lastContact.message}
            </p>
          )}
        </div>
      </div>

      {/* Notes */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-300">
          Notes
        </label>

        <textarea
          rows={4}
          placeholder="Additional notes..."
          {...register('notes')}
          className={`w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none ${
            errors.notes ? 'border-red-500' : ''
          }`}
        />

        {errors.notes && (
          <p className="mt-1 text-sm text-red-500">{errors.notes.message}</p>
        )}
      </div>

      {/* Buttons */}
      <div className="flex flex-col-reverse gap-3 border-t border-slate-800 pt-6 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="h-11 rounded-lg border border-slate-700 px-6 font-medium text-white transition hover:bg-slate-800"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={!isValid || isSubmitting}
          className={`h-11 rounded-lg px-6 font-medium text-white transition ${
            !isValid || isSubmitting
              ? 'cursor-not-allowed bg-slate-600 opacity-60'
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isSubmitting ? (
            <div className="flex items-center gap-2">
              <svg
                className="h-4 w-4 animate-spin"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />

                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                />
              </svg>

              {isEdit ? 'Updating...' : 'Adding...'}
            </div>
          ) : isEdit ? (
            'Update Customer'
          ) : (
            'Add Customer'
          )}
        </button>
      </div>
    </form>
  );
}
