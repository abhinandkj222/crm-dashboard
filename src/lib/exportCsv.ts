import { saveAs } from 'file-saver';

export function exportCustomersToCSV(customers: any[]) {
  const headers = [
    'Name',
    'Email',
    'Phone',
    'Company',
    'Status',
    'Last Contact',
  ];

  const rows = customers.map((customer) => [
    customer.name,
    customer.email,
    customer.phone,
    customer.company,
    customer.status,
    customer.lastContact,
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map((row) => row.join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], {
    type: 'text/csv;charset=utf-8;',
  });

  saveAs(blob, 'customers.csv');
}
