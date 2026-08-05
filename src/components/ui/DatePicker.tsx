'use client';

import * as React from 'react';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';

import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

type DatePickerProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function DatePicker({ value, onChange }: DatePickerProps) {
  const selectedDate = value ? new Date(value) : undefined;

  return (
    <Popover>
      <PopoverTrigger className="flex h-11 w-full items-center justify-between rounded-lg border border-slate-700 bg-slate-950 px-4 text-white">
        <span>
          {selectedDate ? format(selectedDate, 'PPP') : 'Select date'}
        </span>

        <CalendarIcon className="h-4 w-4 text-slate-400" />
      </PopoverTrigger>

      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={(date) => {
            if (date) {
              onChange(format(date, 'yyyy-MM-dd'));
            }
          }}
        />
      </PopoverContent>
    </Popover>
  );
}
