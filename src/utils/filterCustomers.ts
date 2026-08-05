import { Customer } from "@/types/customer";
import { CustomerFilters } from "@/types/filter";

export function filterCustomers(
  customers: Customer[],
  filters: CustomerFilters
): Customer[] {
  return customers.filter((customer) => {
    const search = filters.search.toLowerCase();

    const matchesSearch =
      customer.name.toLowerCase().includes(search) ||
      customer.email.toLowerCase().includes(search) ||
      customer.company.toLowerCase().includes(search);

    const matchesStatus =
      filters.status.length === 0 ||
      filters.status.includes(customer.status);

    const matchesCompany =
      filters.companies.length === 0 ||
      filters.companies.includes(customer.company);

    const matchesEmail =
      filters.email === "" ||
      customer.email
        .toLowerCase()
        .includes(filters.email.toLowerCase());

    const matchesPhone =
      filters.phone === "" ||
      customer.phone.includes(filters.phone);

    const matchesFromDate =
      filters.fromDate === "" ||
      customer.lastContact >= filters.fromDate;

    const matchesToDate =
      filters.toDate === "" ||
      customer.lastContact <= filters.toDate;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesCompany &&
      matchesEmail &&
      matchesPhone &&
      matchesFromDate &&
      matchesToDate
    );
  });
}