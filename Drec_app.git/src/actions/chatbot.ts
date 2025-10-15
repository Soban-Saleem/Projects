'use server';

import { searchPlots } from '@/ai/flows/chatbot-plot-search';
import { addPlotWithChatbot } from '@/ai/flows/chatbot-add-plot';

interface ChatResponse {
  role: 'user' | 'assistant';
  content: string;
}

export async function submitMessage(message: string): Promise<ChatResponse> {
  try {
    // A simple router to decide which flow to call based on keywords.
    const lowerCaseMessage = message.toLowerCase();

    if (lowerCaseMessage.includes('add') && lowerCaseMessage.includes('plot')) {
      const result = await addPlotWithChatbot({ naturalLanguageInput: message });
      return {
        role: 'assistant',
        content: result.message || (result.success ? "Plot added successfully." : "Failed to add plot."),
      };
    } 
    
    if (lowerCaseMessage.includes('plot') || lowerCaseMessage.includes('show') || lowerCaseMessage.includes('find')) {
      const result = await searchPlots({ query: message });
      
      let responseContent = result.summary;
      if (result.results && result.results.length > 0) {
        const plotsText = result.results.map(p => 
          `- Plot ${p.plotNumber} in Block ${p.block} (${p.area}), Status: ${p.status}`
        ).join('\n');
        responseContent += `\n\nHere are the plots I found:\n${plotsText}`;
      }

      return {
        role: 'assistant',
        content: responseContent || "I couldn't find any specific results, but the search was successful.",
      };
    }

    // Default response if no specific tool is triggered.
    return {
      role: 'assistant',
      content: "I can help with searching or adding plots. Try 'show me available plots' or 'add a 5 marla plot in block C'.",
    };

  } catch (error) {
    console.error('Chatbot action error:', error);
    return {
      role: 'assistant',
      content: 'Sorry, I encountered an error. Please try again.',
    };
  }
}