"use server";

import { suggestLeadMessage, type SuggestLeadMessageInput } from '@/ai/flows/suggest-lead-message';

export async function generateAIMessage(input: SuggestLeadMessageInput) {
  try {
    const result = await suggestLeadMessage(input);
    return { success: true, message: result.message };
  } catch (error) {
    console.error(error);
    return { success: false, message: 'Failed to generate message.' };
  }
}
