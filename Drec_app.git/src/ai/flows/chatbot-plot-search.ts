'use server';

/**
 * @fileOverview This file defines a Genkit flow for searching plots using a chatbot powered by Gemini API.
 *
 * The flow allows users to search for plots based on criteria like block, area, or status.
 *
 * - `searchPlots`: The main function to initiate the plot search.
 * - `SearchPlotsInput`: The input type for the `searchPlots` function.
 * - `SearchPlotsOutput`: The output type for the `searchPlots` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { getPlots as getAllPlots } from '@/lib/api';

const SearchPlotsInputSchema = z.object({
  query: z.string().describe('The user query for searching plots.'),
});
export type SearchPlotsInput = z.infer<typeof SearchPlotsInputSchema>;

const PlotSchema = z.object({
  plotNumber: z.string().describe('The plot number.'),
  block: z.string().describe('The block the plot is located in.'),
  area: z.string().describe('The area of the plot (Marla/Kanal).'),
  status: z.string().describe('The status of the plot (Available/Sold/Pending).'),
  buyPrice: z.string().describe('The buy price of the plot in PKR.'),
  sellPrice: z.string().describe('The sell price of the plot in PKR.'),
});

const SearchPlotsOutputSchema = z.object({
  results: z.array(PlotSchema).describe('The search results, which are a list of plots matching the query.'),
  summary: z.string().describe('A summary of the search results.'),
});
export type SearchPlotsOutput = z.infer<typeof SearchPlotsOutputSchema>;

export async function searchPlots(input: SearchPlotsInput): Promise<SearchPlotsOutput> {
  return searchPlotsFlow(input);
}


const getPlotsTool = ai.defineTool(
    {
      name: 'getPlots',
      description: 'Retrieves plots from the database based on search criteria.',
      inputSchema: z.object({
        block: z.string().optional().describe('The block to filter by (e.g., "A").'),
        status: z.enum(['Available', 'Sold', 'Pending']).optional().describe('The plot status to filter by.'),
        size: z.string().optional().describe('The size in Marla to filter by (e.g., "5").'),
      }),
      outputSchema: z.array(PlotSchema),
    },
    async (criteria) => {
        console.log('Tool called with criteria:', criteria);
        let plots = await getAllPlots();

        if (criteria.block) {
            plots = plots.filter(p => p.Block.toLowerCase() === criteria.block!.toLowerCase());
        }
        if (criteria.status) {
            plots = plots.filter(p => p.Status === criteria.status);
        }
        if (criteria.size) {
            plots = plots.filter(p => p['Size (Marla)'] === criteria.size);
        }

        return plots.map(p => ({
            plotNumber: p['Plot No.'],
            block: p.Block,
            area: p['Size (Marla)'],
            status: p.Status,
            buyPrice: p['Buy Price'],
            sellPrice: p['Sell Price'],
        }));
    }
);


const prompt = ai.definePrompt({
  name: 'searchPlotsPrompt',
  input: {schema: SearchPlotsInputSchema},
  output: {schema: SearchPlotsOutputSchema},
  prompt: `You are a real estate assistant for Diamond Real Estate in Lahore, Pakistan. You will receive a query from the user and search for plots based on their criteria. The plots are stored in a database that you can access using the tool getPlots.

  Analyze the user's query to extract search criteria such as block, plot status (Available, Sold, or Pending), and size (in Marla). Then, call the getPlots tool with the extracted criteria.

  Finally, summarize the results in a friendly and informative way. If there are results, also include the raw results in the 'results' field of your output.

  User Query: {{{query}}}
  `, 
  tools: [getPlotsTool]
});

const searchPlotsFlow = ai.defineFlow(
  {
    name: 'searchPlotsFlow',
    inputSchema: SearchPlotsInputSchema,
    outputSchema: SearchPlotsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
