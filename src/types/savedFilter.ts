export type SavedFilter = {
  id: number;
  name: string;

  activeStatus: boolean;
  inactiveStatus: boolean;

  selectedCompanies: string[];

  fromDate: string;
  toDate: string;

  phoneFilter: string;
  emailFilter: string;
};