'use server';

/**
 * @fileOverview Implements a Genkit flow for querying payment information using the Gemini-powered chatbot.
 *
 * - `queryPayments`: A function that takes a natural language query and returns relevant payment information.
 * - `PaymentQueryInput`: The input type for the `queryPayments` function.
 * - `PaymentQueryOutput`: The return type for the `queryPayments` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PaymentQueryInputSchema = z.object({
  query: z.string().describe('A natural language query about payment information.'),
});

export type PaymentQueryInput = z.infer<typeof PaymentQueryInputSchema>;

const PaymentQueryOutputSchema = z.object({
  response: z.string().describe('The Gemini-generated response to the payment query.'),
});

export type PaymentQueryOutput = z.infer<typeof PaymentQueryOutputSchema>;

export async function queryPayments(input: PaymentQueryInput): Promise<PaymentQueryOutput> {
  return paymentQueryFlow(input);
}

const paymentQueryPrompt = ai.definePrompt({
  name: 'paymentQueryPrompt',
  input: {schema: PaymentQueryInputSchema},
  output: {schema: PaymentQueryOutputSchema},
  prompt: `You are a chatbot assistant for Diamond Real Estate Management, specializing in payment information.
  Respond to the following user query about payments:
  {{query}}
  
  Your responses should be clear and concise, providing relevant information about outstanding payments, client details, or plot-related payment status.
`,
});

const paymentQueryFlow = ai.defineFlow(
  {
    name: 'paymentQueryFlow',
    inputSchema: PaymentQueryInputSchema,
    outputSchema: PaymentQueryOutputSchema,
  },
  async input => {
    const {output} = await paymentQueryPrompt(input);
    return output!;
  }
);
