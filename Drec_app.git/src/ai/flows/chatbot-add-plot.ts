'use server';

/**
 * @fileOverview This file defines a Genkit flow for adding new plots using the Gemini-powered chatbot.
 *
 * It includes:
 * - `addPlotWithChatbot` function: Processes natural language input to add a new plot.
 * - `AddPlotWithChatbotInput`: The input type for the `addPlotWithChatbot` function.
 * - `AddPlotWithChatbotOutput`: The return type for the `addPlotWithChatbot` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { addPlot } from '@/actions/data';
import { revalidatePath } from 'next/cache';
import { generate } from 'genkit';


const PlotDetailsSchema = z.object({
  plotNumber: z.string().describe('The plot number, e.g., "123"'),
  block: z.string().describe('The block name, e.g., "A"'),
  size: z.string().describe('The size of the plot in Marla, e.g., "5"'),
  type: z.enum(['Residential', 'Commercial']).describe('The type of plot'),
  buyPrice: z.string().describe('The buying price in PKR, e.g., "4000000"'),
  sellPrice: z.string().describe('The selling price in PKR, e.g., "4500000"'),
});

const AddPlotToolOutputSchema = z.object({
  success: z.boolean(),
  message: z.string(),
});


const addPlotTool = ai.defineTool(
    {
      name: 'addPlotTool',
      description: 'Adds a new plot to the real estate inventory system.',
      inputSchema: PlotDetailsSchema,
      outputSchema: AddPlotToolOutputSchema,
    },
    async (input) => {
        const formData = new FormData();
        formData.append('plotNumber', input.plotNumber);
        formData.append('block', input.block);
        formData.append('size', input.size);
        formData.append('type', input.type);
        formData.append('buyPrice', input.buyPrice);
        formData.append('sellPrice', input.sellPrice);

        const result = await addPlot({ success: false, message: '' }, formData);
        
        // Revalidate paths to show new data
        if (result.success) {
            revalidatePath('/dashboard/plots');
            revalidatePath('/dashboard');
        }

        return result;
    }
  );


const AddPlotWithChatbotInputSchema = z.object({
  naturalLanguageInput: z
    .string()
    .describe(
      'Natural language input describing the plot to be added, e.g., \'Add a new 5 Marla plot in Block A for 4,500,000, residential.\''
    ),
});
export type AddPlotWithChatbotInput = z.infer<typeof AddPlotWithChatbotInputSchema>;

const AddPlotWithChatbotOutputSchema = z.object({
  success: z.boolean().describe('Indicates whether the plot was added successfully.'),
  message: z.string().describe('A message indicating the result of the operation.'),
});
export type AddPlotWithChatbotOutput = z.infer<typeof AddPlotWithChatbotOutputSchema>;


export async function addPlotWithChatbot(input: AddPlotWithChatbotInput): Promise<AddPlotWithChatbotOutput> {
  return addPlotWithChatbotFlow(input);
}


const addPlotWithChatbotFlow = ai.defineFlow(
  {
    name: 'addPlotWithChatbotFlow',
    inputSchema: AddPlotWithChatbotInputSchema,
    outputSchema: AddPlotWithChatbotOutputSchema,
  },
  async (input) => {
    try {
      const llmResponse = await generate({
        model: 'googleai/gemini-2.5-flash',
        prompt: `You are a real estate assistant for Diamond Real Estate.
The user wants to add a new plot to the inventory.
Extract the details from the user's request and use the 'addPlotTool' to add the plot.
If any required information is missing, ask the user for it. Do not call the tool without all required fields (plotNumber, block, size, type, buyPrice, sellPrice).

User's request: "${input.naturalLanguageInput}"`,
        tools: [addPlotTool],
      });

      const toolRequest = llmResponse.toolRequests()[0];

      if (toolRequest) {
        const toolResponse = await toolRequest.run();
        
        // Check if toolResponse is a string and parse it if necessary
        const result = typeof toolResponse.output === 'string' ? JSON.parse(toolResponse.output) : toolResponse.output;

        return {
          success: result.success,
          message: result.message,
        };
      } else {
        return {
          success: false,
          message: llmResponse.text(),
        };
      }
    } catch (error: any) {
      console.error('Error adding plot via chatbot:', error);
      return {
        success: false,
        message: `Failed to add plot through chat. ${error.message ?? 'Unknown error'}`,
      };
    }
  }
);
