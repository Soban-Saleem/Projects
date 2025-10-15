import { blocks, plots, clients, payments, transactions } from '@/lib/data';
import type { Plot, Client, Transaction, Payment, Block } from '@/lib/types';
import { unstable_noStore as noStore } from 'next/cache';

async function getLocalData<T>(data: T[]): Promise<T[]> {
  noStore();
  // Simulate async operation
  return Promise.resolve(data);
}

export const getPlots = () => getLocalData<Plot>(plots);
export const getClients = () => getLocalData<Client>(clients);
export const getTransactions = () => getLocalData<Transaction>(transactions);
export const getPayments = () => getLocalData<Payment>(payments);
export const getBlocks = () => getLocalData<Block>(blocks);

export async function getClientById(id: string): Promise<Client | undefined> {
  noStore();
  const allClients = await getClients();
  return allClients.find(client => client['Client ID'] === id);
}

export async function getTransactionsWithDetails() {
  noStore();
  const [transactionsData, plotsData, clientsData] = await Promise.all([
    getTransactions(),
    getPlots(),
    getClients(),
  ]);

  return transactionsData.map(transaction => {
    const plot = plotsData.find(p => p['Plot ID'] === transaction['Plot ID']);
    const buyer = clientsData.find(c => c['Client ID'] === transaction['Buyer ID']);
    const seller = clientsData.find(c => c['Client ID'] === transaction['Seller ID']);
    return {
      ...transaction,
      plot,
      buyer,
      seller,
    }
  });
}

export async function getDashboardStats() {
  noStore();
  const [plotsData, clientsData, paymentsData, transactionsData] = await Promise.all([
    getPlots(),
    getClients(),
    getPayments(),
    getTransactions(),
  ]);

  const totalPlots = plotsData.length;
  const soldPlots = plotsData.filter(p => p.Status === 'Sold').length;
  const availablePlots = plotsData.filter(p => p.Status === 'Available').length;
  const pendingPlots = plotsData.filter(p => p.Status === 'Pending').length;

  const totalClients = clientsData.length;
  
  const totalRevenue = transactionsData.reduce((acc, t) => acc + (parseFloat(t['Sell Price']) || 0), 0);
  const totalProfit = transactionsData.reduce((acc, t) => acc + (parseFloat(t['Profit/Loss']) || 0), 0);

  const pendingPayments = paymentsData.filter(p => p.Status === 'Pending').reduce((acc, p) => acc + (parseFloat(p.Amount) || 0), 0);

  return {
    plots: {
      total: totalPlots,
      sold: soldPlots,
      available: availablePlots,
      pending: pendingPlots,
    },
    clients: {
      total: totalClients,
    },
    finance: {
      totalRevenue,
      totalProfit,
      pendingPayments,
    },
  };
}
