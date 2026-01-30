'use server';
/**
 * @fileOverview An image moderation AI flow.
 *
 * - moderateImage - A function that handles the image moderation process.
 * - ImageModerationInputSchema - The input type for the moderateImage function.
 * - ImageModerationOutputSchema - The return type for the moderateImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const ImageModerationInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A photo to be moderated, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ImageModerationInput = z.infer<typeof ImageModerationInputSchema>;

export const ImageModerationOutputSchema = z.object({
  isSafe: z.boolean().describe('Whether the image is considered safe (not AI-generated and not sexually explicit).'),
  isAiGenerated: z.boolean().describe('Whether the image is likely AI-generated.'),
  isSexuallyExplicit: z.boolean().describe('Whether the image contains sexually explicit content.'),
  reason: z.string().describe('A brief explanation if the image is deemed unsafe. If safe, this will be a confirmation message.'),
});
export type ImageModerationOutput = z.infer<typeof ImageModerationOutputSchema>;

export async function moderateImage(input: ImageModerationInput): Promise<ImageModerationOutput> {
  return imageModerationFlow(input);
}

const moderationPrompt = ai.definePrompt({
    name: 'imageModerationPrompt',
    input: { schema: ImageModerationInputSchema },
    output: { schema: ImageModerationOutputSchema },
    prompt: `Analyze the following image. Determine if it is AI-generated or if it contains sexually explicit content.

Image: {{media url=imageDataUri}}

Based on your analysis, provide a response in the requested JSON format.
- Set 'isAiGenerated' to true if you believe the image is created by an AI, otherwise false.
- Set 'isSexuallyExplicit' to true if the image contains nudity or sexually suggestive content, otherwise false.
- Set 'isSafe' to true only if BOTH 'isAiGenerated' and 'isSexuallyExplicit' are false.
- Provide a brief 'reason' if the image is not safe (e.g., "Image appears to be AI-generated." or "Image contains explicit content."). If it is safe, the reason should be "Image is safe.".`,
    config: {
        safetySettings: [
            { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
            { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
            { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
            { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
        ]
    }
});


const imageModerationFlow = ai.defineFlow(
  {
    name: 'imageModerationFlow',
    description: 'Checks if an image is AI-generated or contains explicit content.',
    inputSchema: ImageModerationInputSchema,
    outputSchema: ImageModerationOutputSchema,
  },
  async (input) => {
    const {output} = await moderationPrompt(input);
    return output!;
  }
);
