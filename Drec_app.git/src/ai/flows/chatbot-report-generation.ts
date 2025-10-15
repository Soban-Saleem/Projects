'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating report summaries using the Gemini chatbot.
 *
 * - `generateReportSummary`:  A function that takes a query and returns a summary of the report.
 * - `ReportSummaryInput`: The input type for the generateReportSummary function.
 * - `ReportSummaryOutput`: The return type for the generateReportSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReportSummaryInputSchema = z.object({
  query: z
    .string()
    .describe("A natural language query requesting a summary of a report.  Examples: 'Show available plots in Block B', 'Download September report'."),
});
export type ReportSummaryInput = z.infer<typeof ReportSummaryInputSchema>;

const ReportSummaryOutputSchema = z.object({
  summary: z.string().describe('A summary of the report based on the query.'),
});
export type ReportSummaryOutput = z.infer<typeof ReportSummaryOutputSchema>;

export async function generateReportSummary(input: ReportSummaryInput): Promise<ReportSummaryOutput> {
  return generateReportSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'reportSummaryPrompt',
  input: {schema: ReportSummaryInputSchema},
  output: {schema: ReportSummaryOutputSchema},
  prompt: `You are an AI-powered chatbot designed to generate quick summaries of reports for Diamond Real Estate Management.

  The user will provide a natural language query, and you should respond with a concise and informative summary.

  Example Queries:
  - "Show available plots in Block B"
  - "Download September report"
  - "What were the total sales for October 2025"

  User Query: {{{query}}}
  `,
});

const generateReportSummaryFlow = ai.defineFlow(
  {
    name: 'generateReportSummaryFlow',
    inputSchema: ReportSummaryInputSchema,
    outputSchema: ReportSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
