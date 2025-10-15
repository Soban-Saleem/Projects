export type Block = {
  'Block ID': string;
  'Block Name': string;
  'Total Plots': string;
};

export type Plot = {
  'Plot ID': string;
  'Block': string;
  'Plot No.': string;
  'Type': 'Residential' | 'Commercial';
  'Size (Marla)': string;
  'Status': 'Available' | 'Sold' | 'Pending';
  'Buy Price': string;
  'Sell Price': string;
  'Client ID': string;
};

export type Client = {
  'Client ID': string;
  'Name': string;
  'CNIC': string;
  'Phone': string;
  'Email': string;
  'Address': string;
  'Role': 'Buyer' | 'Seller' | 'Investor';
};

export type Transaction = {
  'Transaction ID': string;
  'Plot ID': string;
  'Buyer ID': string;
  'Seller ID': string;
  'Transaction Date': string;
  'Buy Price': string;
  'Sell Price': string;
  'Profit/Loss': string;
};

export type Payment = {
  'Payment ID': string;
  'Transaction ID': string;
  'Client ID': string;
  'Amount': string;
  'Payment Date': string;
  'Payment Type': 'Down Payment' | 'Installment';
  'Status': 'Paid' | 'Pending';
};

export type Admin = {
  'Admin ID': string;
  'Name': string;
  'Email': string;
  'Role': 'Super Admin' | 'Sales Admin' | 'Viewer';
  'Last Login': string;
};
