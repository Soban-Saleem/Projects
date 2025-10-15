'use server';

/**
 * @fileOverview An AI agent to update plot records via chatbot.
 *
 * - chatbotRecordUpdate - A function that handles updating plot records based on chatbot input.
 * - ChatbotRecordUpdateInput - The input type for the chatbotRecordUpdate function.
 * - ChatbotRecordUpdateOutput - The return type for the chatbotRecordUpdate function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatbotRecordUpdateInputSchema = z.object({
  query: z
    .string()
    .describe("The user's query to update the plot record, in natural language."),
});
export type ChatbotRecordUpdateInput = z.infer<typeof ChatbotRecordUpdateInputSchema>;

const ChatbotRecordUpdateOutputSchema = z.object({
  updateResult: z
    .string()
    .describe('A confirmation message indicating the success or failure of the plot record update.'),
});
export type ChatbotRecordUpdateOutput = z.infer<typeof ChatbotRecordUpdateOutputSchema>;

export async function chatbotRecordUpdate(
  input: ChatbotRecordUpdateInput
): Promise<ChatbotRecordUpdateOutput> {
  return chatbotRecordUpdateFlow(input);
}

const chatbotRecordUpdatePrompt = ai.definePrompt({
  name: 'chatbotRecordUpdatePrompt',
  input: {schema: ChatbotRecordUpdateInputSchema},
  output: {schema: ChatbotRecordUpdateOutputSchema},
  prompt: `You are an assistant designed to update plot records based on user queries.

  The user will provide a query in natural language, and you should interpret the query to update the plot record accordingly.
  Respond with a confirmation message indicating the success or failure of the plot record update.

  Example Queries:
  - "Mark plot 18 as sold to Ali Khan for ₨7,800,000"
  - "Update the price of plot 23 in Block C to ₨8,500,000"

  Query: {{{query}}}`,
});

const chatbotRecordUpdateFlow = ai.defineFlow(
  {
    name: 'chatbotRecordUpdateFlow',
    inputSchema: ChatbotRecordUpdateInputSchema,
    outputSchema: ChatbotRecordUpdateOutputSchema,
  },
  async input => {
    const {output} = await chatbotRecordUpdatePrompt(input);
    return output!;
  }
);
