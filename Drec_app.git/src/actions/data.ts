'use server';

import fs from 'node:fs/promises';
import path from 'node:path';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import type { Plot, Block, Client } from '@/lib/types';

const dataFilePath = path.join(process.cwd(), 'src', 'lib', 'data.ts');

// Helper to generate a random ID
function generateId(prefix: string) {
  return `${prefix}${Math.random().toString(36).substr(2, 9)}`;
}

// Zod schema for new plot validation
const AddPlotSchema = z.object({
  block: z.string().min(1, 'Block is required'),
  plotNumber: z.string().min(1, 'Plot number is required'),
  type: z.enum(['Residential', 'Commercial']),
  size: z.string().min(1, 'Size is required'),
  buyPrice: z.string().min(1, 'Buy price is required'),
  sellPrice: z.string().min(1, 'Sell price is required'),
});

export async function addPlot(prevState: any, formData: FormData) {
  try {
    const validatedFields = AddPlotSchema.safeParse({
      block: formData.get('block'),
      plotNumber: formData.get('plotNumber'),
      type: formData.get('type'),
      size: formData.get('size'),
      buyPrice: formData.get('buyPrice'),
      sellPrice: formData.get('sellPrice'),
    });

    if (!validatedFields.success) {
      console.error('Validation errors:', validatedFields.error.flatten().fieldErrors);
      return { success: false, message: 'Invalid form data. Please check all fields.' };
    }

    const { block, plotNumber, type, size, buyPrice, sellPrice } = validatedFields.data;

    const newPlot: Plot = {
      'Plot ID': generateId('P'),
      'Block': block,
      'Plot No.': plotNumber,
      'Type': type,
      'Size (Marla)': size,
      'Status': 'Available',
      'Buy Price': buyPrice,
      'Sell Price': sellPrice,
      'Client ID': '',
    };
    
    // Read the current file content, dynamically import data, and then write back
    const { plots, blocks, clients, transactions, payments, admins } = await import('@/lib/data');
    const updatedPlots = [...plots, newPlot];

    const fileContent = `import type { Plot, Client, Transaction, Payment, Block } from '@/lib/types';

export const blocks: Block[] = ${JSON.stringify(blocks, null, 2)};

export const plots: Plot[] = ${JSON.stringify(updatedPlots, null, 2)};

export const clients: Client[] = ${JSON.stringify(clients, null, 2)};

export const transactions: Transaction[] = ${JSON.stringify(transactions, null, 2)};

export const payments: Payment[] = ${JSON.stringify(payments, null, 2)};

export const admins: any[] = ${JSON.stringify(admins, null, 2)};
`;
    await fs.writeFile(dataFilePath, fileContent, 'utf-8');

    revalidatePath('/dashboard/plots');
    revalidatePath('/dashboard');
    return { success: true, message: `Plot ${plotNumber} in Block ${block} added successfully.` };

  } catch (error) {
    console.error('Failed to add plot:', error);
    return { success: false, message: 'Failed to add plot.' };
  }
}

// Zod schema for new block validation
const AddBlockSchema = z.object({
    blockName: z.string().min(1, 'Block name is required'),
    totalPlots: z.string().min(1, 'Total plots is required'),
});

export async function addBlock(prevState: any, formData: FormData) {
    try {
        const validatedFields = AddBlockSchema.safeParse({
            blockName: formData.get('blockName'),
            totalPlots: formData.get('totalPlots'),
        });

        if (!validatedFields.success) {
            console.error('Validation errors:', validatedFields.error.flatten().fieldErrors);
            return { success: false, message: 'Invalid form data.' };
        }

        const { blockName, totalPlots } = validatedFields.data;

        const newBlock: Block = {
            'Block ID': generateId('B'),
            'Block Name': blockName,
            'Total Plots': totalPlots,
        };

        const { plots, blocks, clients, transactions, payments, admins } = await import('@/lib/data');
        const updatedBlocks = [...blocks, newBlock];

        const fileContent = `import type { Plot, Client, Transaction, Payment, Block } from '@/lib/types';

export const blocks: Block[] = ${JSON.stringify(updatedBlocks, null, 2)};

export const plots: Plot[] = ${JSON.stringify(plots, null, 2)};

export const clients: Client[] = ${JSON.stringify(clients, null, 2)};

export const transactions: Transaction[] = ${JSON.stringify(transactions, null, 2)};

export const payments: Payment[] = ${JSON.stringify(payments, null, 2)};

export const admins: any[] = ${JSON.stringify(admins, null, 2)};
`;

        await fs.writeFile(dataFilePath, fileContent, 'utf-8');

        revalidatePath('/dashboard/blocks');
        revalidatePath('/dashboard');

        return { success: true, message: `Block ${blockName} added successfully.` };
    } catch (error) {
        console.error('Failed to add block:', error);
        return { success: false, message: 'Failed to add block.' };
    }
}

// Zod schema for new client validation
const AddClientSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  cnic: z.string().min(1, 'CNIC is required'),
  phone: z.string().min(1, 'Phone is required'),
  email: z.string().email('Invalid email address'),
  address: z.string().min(1, 'Address is required'),
  role: z.enum(['Buyer', 'Seller', 'Investor']),
});

export async function addClient(prevState: any, formData: FormData) {
  try {
    const validatedFields = AddClientSchema.safeParse({
      name: formData.get('name'),
      cnic: formData.get('cnic'),
      phone: formData.get('phone'),
      email: formData.get('email'),
      address: formData.get('address'),
      role: formData.get('role'),
    });

    if (!validatedFields.success) {
      console.error('Validation errors:', validatedFields.error.flatten().fieldErrors);
      return { success: false, message: 'Invalid form data.' };
    }

    const { name, cnic, phone, email, address, role } = validatedFields.data;

    const newClient: Client = {
      'Client ID': generateId('C'),
      'Name': name,
      'CNIC': cnic,
      'Phone': phone,
      'Email': email,
      'Address': address,
      'Role': role,
    };

    const { plots, blocks, clients, transactions, payments, admins } = await import('@/lib/data');
    const updatedClients = [...clients, newClient];

    const fileContent = `import type { Plot, Client, Transaction, Payment, Block } from '@/lib/types';

export const blocks: Block[] = ${JSON.stringify(blocks, null, 2)};

export const plots: Plot[] = ${JSON.stringify(plots, null, 2)};

export const clients: Client[] = ${JSON.stringify(updatedClients, null, 2)};

export const transactions: Transaction[] = ${JSON.stringify(transactions, null, 2)};

export const payments: Payment[] = ${JSON.stringify(payments, null, 2)};

export const admins: any[] = ${JSON.stringify(admins, null, 2)};
`;

    await fs.writeFile(dataFilePath, fileContent, 'utf-8');

    revalidatePath('/dashboard/clients');
    revalidatePath('/dashboard');

    return { success: true, message: `Client ${name} added successfully.` };
  } catch (error) {
    console.error('Failed to add client:', error);
    return { success: false, message: 'Failed to add client.' };
  }
}
