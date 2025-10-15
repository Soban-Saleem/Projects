import { config } from 'dotenv';
config();

import '@/ai/flows/chatbot-record-update.ts';
import '@/ai/flows/chatbot-report-generation.ts';
import '@/ai/flows/chatbot-payment-query.ts';
import '@/ai/flows/chatbot-add-plot.ts';
import '@/ai/flows/chatbot-plot-search.ts';