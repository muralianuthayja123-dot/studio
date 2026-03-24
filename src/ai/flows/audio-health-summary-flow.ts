
'use server';
/**
 * @fileOverview Converts clinical summaries into audio for patient accessibility.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';
import wav from 'wav';

const AudioSummaryInputSchema = z.object({
  summary: z.string().describe('The clinical text to convert to speech.'),
});

export async function generateAudioSummary(input: {summary: string}) {
  return audioSummaryFlow(input);
}

const audioSummaryFlow = ai.defineFlow(
  {
    name: 'audioSummaryFlow',
    inputSchema: AudioSummaryInputSchema,
    outputSchema: z.object({
      audioUri: z.string(),
    }),
  },
  async (input) => {
    const { media } = await ai.generate({
      model: googleAI.model('gemini-2.5-flash-preview-tts'),
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Algenib' },
          },
        },
      },
      prompt: `Please read this health summary for the patient in a calm, clear, and reassuring medical tone: ${input.summary}`,
    });

    if (!media) {
      throw new Error('No audio media returned from Genkit');
    }

    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );

    const wavData = await toWav(audioBuffer);

    return {
      audioUri: 'data:audio/wav;base64,' + wavData,
    };
  }
);

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs: Buffer[] = [];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}
