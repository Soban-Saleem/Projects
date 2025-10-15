import type { Plot, Client, Transaction, Payment, Block } from '@/lib/types';

export const blocks: Block[] = [
  {
    "Block ID": "B001",
    "Block Name": "A",
    "Total Plots": "100"
  },
  {
    "Block ID": "B002",
    "Block Name": "B",
    "Total Plots": "150"
  },
  {
    "Block ID": "B003",
    "Block Name": "C",
    "Total Plots": "120"
  },
  {
    "Block ID": "B004",
    "Block Name": "D",
    "Total Plots": "80"
  },
  {
    "Block ID": "Bnvqz2izcs",
    "Block Name": "AA",
    "Total Plots": "55"
  }
];

export const plots: Plot[] = [
  {
    "Plot ID": "P001",
    "Block": "A",
    "Plot No.": "1",
    "Type": "Residential",
    "Size (Marla)": "5",
    "Status": "Sold",
    "Buy Price": "4000000",
    "Sell Price": "4500000",
    "Client ID": "C001"
  },
  {
    "Plot ID": "P002",
    "Block": "A",
    "Plot No.": "2",
    "Type": "Residential",
    "Size (Marla)": "5",
    "Status": "Available",
    "Buy Price": "4200000",
    "Sell Price": "4700000",
    "Client ID": ""
  },
  {
    "Plot ID": "P003",
    "Block": "B",
    "Plot No.": "10",
    "Type": "Commercial",
    "Size (Marla)": "8",
    "Status": "Sold",
    "Buy Price": "8000000",
    "Sell Price": "9000000",
    "Client ID": "C002"
  },
  {
    "Plot ID": "P004",
    "Block": "C",
    "Plot No.": "25",
    "Type": "Residential",
    "Size (Marla)": "10",
    "Status": "Pending",
    "Buy Price": "6000000",
    "Sell Price": "6500000",
    "Client ID": "C003"
  },
  {
    "Plot ID": "Pvn604w1ki",
    "Block": "A",
    "Plot No.": "25",
    "Type": "Commercial",
    "Size (Marla)": "5",
    "Status": "Available",
    "Buy Price": "4500000",
    "Sell Price": "5500000",
    "Client ID": ""
  }
];

export const clients: Client[] = [
  {
    "Client ID": "C001",
    "Name": "Ahmed Khan",
    "CNIC": "35202-1234567-1",
    "Phone": "0300-1234567",
    "Email": "ahmed.khan@email.com",
    "Address": "123 Main St, Lahore",
    "Role": "Buyer"
  },
  {
    "Client ID": "C002",
    "Name": "Fatima Ali",
    "CNIC": "35202-7654321-2",
    "Phone": "0321-7654321",
    "Email": "fatima.ali@email.com",
    "Address": "456 Iqbal Town, Lahore",
    "Role": "Buyer"
  },
  {
    "Client ID": "C003",
    "Name": "Zain Malik",
    "CNIC": "35202-1122334-3",
    "Phone": "0333-1122334",
    "Email": "zain.malik@email.com",
    "Address": "789 Garden Town, Lahore",
    "Role": "Seller"
  },
  {
    "Client ID": "C004",
    "Name": "Ayesha Bibi",
    "CNIC": "35202-4455667-4",
    "Phone": "0345-4455667",
    "Email": "ayesha.bibi@email.com",
    "Address": "101 DHA, Lahore",
    "Role": "Investor"
  }
];

export const transactions: Transaction[] = [
  {
    "Transaction ID": "T001",
    "Plot ID": "P001",
    "Buyer ID": "C001",
    "Seller ID": "C003",
    "Transaction Date": "2023-10-15",
    "Buy Price": "4000000",
    "Sell Price": "4500000",
    "Profit/Loss": "500000"
  },
  {
    "Transaction ID": "T002",
    "Plot ID": "P003",
    "Buyer ID": "C002",
    "Seller ID": "C003",
    "Transaction Date": "2023-11-01",
    "Buy Price": "8000000",
    "Sell Price": "9000000",
    "Profit/Loss": "1000000"
  }
];

export const payments: Payment[] = [
  {
    "Payment ID": "PAY001",
    "Transaction ID": "T001",
    "Client ID": "C001",
    "Amount": "1000000",
    "Payment Date": "2023-10-15",
    "Payment Type": "Down Payment",
    "Status": "Paid"
  },
  {
    "Payment ID": "PAY002",
    "Transaction ID": "T001",
    "Client ID": "C001",
    "Amount": "500000",
    "Payment Date": "2023-11-15",
    "Payment Type": "Installment",
    "Status": "Paid"
  },
  {
    "Payment ID": "PAY003",
    "Transaction ID": "T002",
    "Client ID": "C002",
    "Amount": "2000000",
    "Payment Date": "2023-11-01",
    "Payment Type": "Down Payment",
    "Status": "Paid"
  },
  {
    "Payment ID": "PAY004",
    "Transaction ID": "T001",
    "Client ID": "C001",
    "Amount": "500000",
    "Payment Date": "2023-12-15",
    "Payment Type": "Installment",
    "Status": "Pending"
  }
];

export const admins: any[] = [];
