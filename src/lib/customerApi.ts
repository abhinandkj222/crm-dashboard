import { customers } from '@/data/customers';
import { CustomerFormData } from './customerSchema';


export const reorderCustomers = async (
  customers: any[]
) => {
  await new Promise((resolve) => setTimeout(resolve, 300));

  saveCustomerDB(customers);

  return customers;
};

const STORAGE_KEY = 'crm-customers';

const getCustomerDB = () => {
  if (typeof window === 'undefined') {
    return customers;
  }

  const storedCustomers = localStorage.getItem(STORAGE_KEY);

  if (!storedCustomers) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));

    return customers;
  }

  return JSON.parse(storedCustomers);
};

const saveCustomerDB = (customerDB: any[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(customerDB));
};

export const getCustomers = async () => {
  await new Promise((resolve) => setTimeout(resolve, 800));

  return getCustomerDB();
};

export const addCustomer = async (customer: CustomerFormData) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const customerDB = getCustomerDB();

  const newCustomer = {
    id: Date.now(),
    ...customer,
    status: customer.status === 'Active Customer' ? 'Active' : 'Inactive',
  };

  customerDB.unshift(newCustomer);

  saveCustomerDB(customerDB);

  return newCustomer;
};

export const updateCustomer = async (customer: any) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const customerDB = getCustomerDB();

  const index = customerDB.findIndex((c: any) => c.id === customer.id);

  if (index !== -1) {
    customerDB[index] = {
      ...customer,
      status:
        customer.status === 'Active Customer' ? 'Active' : customer.status,
    };

    saveCustomerDB(customerDB);
  }

  return customer;
};

export const deleteCustomer = async (id: number) => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const customerDB = getCustomerDB();

  const updatedCustomers = customerDB.filter(
    (customer: any) => customer.id !== id,
  );

  saveCustomerDB(updatedCustomers);

  return true;
};
