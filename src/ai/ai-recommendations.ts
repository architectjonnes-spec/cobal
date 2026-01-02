// The AI-Powered Recommendations tool uses GenAI to analyze user viewing history and provide personalized movie and TV show recommendations.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendationInputSchema = z.object({
  viewingHistory: z.array(
    z.object({
      title: z.string(),
      genre: z.string(),
      rating: z.number().optional(),
    })
  ).describe('The user viewing history, including title, genre, and optional rating.'),
});

export type RecommendationInput = z.infer<typeof RecommendationInputSchema>;

const RecommendationOutputSchema = z.object({
  shouldRecommend: z.boolean().describe('Whether or not the AI should provide a recommendation based on the viewing history.'),
  recommendations: z.array(
    z.object({
      title: z.string(),
      genre: z.string(),
      reason: z.string().optional(),
    })
  ).optional().describe('Personalized movie and TV show recommendations based on viewing history.'),
});

export type RecommendationOutput = z.infer<typeof RecommendationOutputSchema>;

export async function getRecommendations(input: RecommendationInput): Promise<RecommendationOutput> {
  return recommendationsFlow(input);
}

const recommendationsPrompt = ai.definePrompt({
  name: 'recommendationsPrompt',
  input: {schema: RecommendationInputSchema},
  output: {schema: RecommendationOutputSchema},
  prompt: `You are an AI movie and TV show recommendation expert.

  Analyze the user's viewing history to determine if you should provide recommendations.
  If the viewing history is too short, or there is not a strong pattern, set shouldRecommend to false, and do not provide any recommendations.
  If there is a strong viewing pattern, provide 3 movie or TV show recommendations that align with their viewing history.

  Here is the user's viewing history:
  {{#each viewingHistory}}
  - Title: {{this.title}}, Genre: {{this.genre}}{{#if this.rating}}, Rating: {{this.rating}}{{/if}}
  {{/each}}
  `,
});

const recommendationsFlow = ai.defineFlow(
  {
    name: 'recommendationsFlow',
    inputSchema: RecommendationInputSchema,
    outputSchema: RecommendationOutputSchema,
  },
  async input => {
    const {output} = await recommendationsPrompt(input);
    return output!;
  }
);
