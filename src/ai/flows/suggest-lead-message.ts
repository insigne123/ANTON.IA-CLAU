// A Genkit Flow for generating personalized lead messages based on a company profile.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestLeadMessageInputSchema = z.object({
  companyProfile: z.string().describe('The company profile to generate a lead message from.'),
  leadName: z.string().describe('The name of the lead to personalize the message for.'),
});
export type SuggestLeadMessageInput = z.infer<typeof SuggestLeadMessageInputSchema>;

const SuggestLeadMessageOutputSchema = z.object({
  message: z.string().describe('The generated lead message.'),
});
export type SuggestLeadMessageOutput = z.infer<typeof SuggestLeadMessageOutputSchema>;

export async function suggestLeadMessage(input: SuggestLeadMessageInput): Promise<SuggestLeadMessageOutput> {
  return suggestLeadMessageFlow(input);
}

const suggestLeadMessagePrompt = ai.definePrompt({
  name: 'suggestLeadMessagePrompt',
  input: {schema: SuggestLeadMessageInputSchema},
  output: {schema: SuggestLeadMessageOutputSchema},
  prompt: `You are an AI assistant specialized in generating personalized lead messages.

  Based on the company profile provided, create a short and engaging message to invite the lead to explore the company.
  Personalize the message to the lead using their name.

  Company Profile: {{{companyProfile}}}
  Lead Name: {{{leadName}}}

  Message:`,
});

const suggestLeadMessageFlow = ai.defineFlow(
  {
    name: 'suggestLeadMessageFlow',
    inputSchema: SuggestLeadMessageInputSchema,
    outputSchema: SuggestLeadMessageOutputSchema,
  },
  async input => {
    const {output} = await suggestLeadMessagePrompt(input);
    return output!;
  }
);
