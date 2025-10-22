import { GoogleGenAI, Modality } from "@google/genai";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateImagePrompt(mood: string, color: string, style: string): Promise<string> {
  const prompt = `
    You are an AI creative director specializing in generating prompts for AI image models. 
    Your task is to create a single, cohesive, and highly detailed paragraph that describes a visually stunning portrait of an anime or 2D-style face.
    The defining characteristic of this portrait MUST be the facial expression, which should be a clear and literal representation of the provided mood.

    **Instructions:**
    1.  **Focus on Facial Expression:** The eyes, eyebrows, and mouth must be described in detail to powerfully convey the specified mood. The expression should be the central theme of the image.
    2.  **Style:** The art piece must be in an anime or 2D digital art style.
    3.  **Incorporate Elements:** Seamlessly weave the given color palette and art style into the description of the hair, background, and lighting to support and amplify the facial expression.
    4.  **No Metaphors for the Face:** The mood should be expressed through the face directly, not through abstract metaphors. For example, for 'Sad', describe downturned lips and sorrowful eyes, not 'a landscape of sorrow'.
    5.  **Output:** The output must be only the prompt itself, a single paragraph, ready to be fed into an image generator. Do not mention the input words 'mood', 'color', or 'style'.

    **User Input:**
    - **Mood:** ${mood}
    - **Color Palette:** ${color}
    - **Art Style:** ${style}

    **Example for Mood 'Happy':**
    A radiant 2D anime portrait of a face beaming with pure joy. The eyes are large and sparkling, crinkled at the corners with a genuine, infectious smile that reaches them. The mouth is open in a wide, happy grin, revealing perfect teeth. The hair, in a vibrant futurism style, flows with sunset vibe colors, catching the light like spun gold. The background is a soft, dreamlike blur of pastel dreams, enhancing the feeling of blissful contentment.

    **Example for Mood 'Angry':**
    A striking 2D anime portrait of a face contorted in fury. The eyebrows are sharply angled downwards, furrowed tightly over narrowed, glaring eyes that burn with intensity. The mouth is drawn back in a snarl, teeth bared. The hair, rendered with cyberpunk glow, seems to crackle with neon night energy against a dark, chaotic background of surreal abstraction. Sharp, dramatic lighting from below casts harsh shadows, accentuating the rage on the well-defined facial features.
  `;
  
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          temperature: 0.8,
          topP: 1,
          topK: 1,
        }
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error generating image prompt:", error);
    throw new Error("The AI had trouble coming up with a creative prompt. This can happen with new ideas. Please try again.");
  }
}

export async function generateFusedImagePrompt(prompts: string[]): Promise<string> {
  const sourcePrompts = prompts.map((p, i) => `- Prompt ${i + 1}: "${p}"`).join('\n');
  
  const prompt = `
    You are an AI creative director specializing in synthesizing artistic concepts.
    Your task is to take multiple art prompts and fuse them into a single, new, and imaginative prompt for an AI image generator.
    The new prompt must harmoniously blend the core moods, subjects, and artistic styles of all the source prompts, creating a unique and compelling visual concept that still honors the essence of each original idea.
    The final output must be a single, detailed paragraph describing an anime or 2D-style digital art face, similar in structure to the source prompts.

    **Source Prompts:**
    ${sourcePrompts}

    **Instructions:**
    1.  Analyze the key emotional themes, color palettes, and stylistic elements from each source prompt.
    2.  Combine these elements into a cohesive and novel description for a single image. Do not just list the elements; weave them together naturally.
    3.  The final prompt must be only the prompt itself, as a single paragraph. Do not include any titles, introductory text, or explanations.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          temperature: 0.9,
          topP: 1,
          topK: 1,
        }
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error generating fused image prompt:", error);
    throw new Error("The AI had trouble fusing these creative concepts. Please try a different combination of NFTs.");
  }
}

export async function generateImage(prompt: string): Promise<string> {
  try {
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
            numberOfImages: 1,
            outputMimeType: 'image/png',
            aspectRatio: '1:1',
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
        const base64ImageBytes = response.generatedImages[0].image.imageBytes;
        return `data:image/png;base64,${base64ImageBytes}`;
    } else {
        throw new Error("The AI understood the prompt but couldn't create an image. This can sometimes happen with very abstract concepts. Please try rephrasing your idea.");
    }
  } catch (error) {
    console.error("Error generating image:", error);
    if (error instanceof Error && error.message.startsWith("The AI understood")) {
        throw error; // Re-throw our specific, user-friendly error
    }
    throw new Error("The AI couldn't create your artwork at the moment. This might be a temporary issue. Please wait a moment and try again.");
  }
}

export async function editImage(base64ImageData: string, prompt: string): Promise<string> {
  const base64Data = base64ImageData.split(',')[1];
  
  const imagePart = {
    inlineData: {
      mimeType: 'image/png',
      data: base64Data,
    },
  };

  const textPart = {
    text: prompt,
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [imagePart, textPart] },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    
    // If no image is returned, maybe the model just responded with text.
    for (const part of response.candidates[0].content.parts) {
      if (part.text) {
        throw new Error(`The AI responded with text instead of an image: "${part.text}"`);
      }
    }

    throw new Error("The AI failed to generate a remixed image. No image data was returned.");

  } catch (error) {
    console.error("Error editing image:", error);
    if (error instanceof Error && error.message.startsWith("The AI responded")) {
        throw error;
    }
    throw new Error("The AI couldn't remix your artwork at the moment. Please try a different prompt or try again later.");
  }
}


export async function generateCommunityChat(moodName: string, moodPrompt: string): Promise<{username: string; text: string; stickerId?: string}[]> {
  const prompt = `
    You are an AI simulating a community chat for the MOODNFT app.
    A user has selected an NFT they created based on the mood: "${moodName}". The original inspiration was: "${moodPrompt}".
    Generate a short, realistic, and engaging chat log with 5-7 messages from different fictional users.
    These users are also artists in the MOODNFT community and are discussing their own feelings and art related to this specific mood.

    **Sticker IDs available:**
    - DIAMOND_HANDS
    - ROCKET
    - PAINT_PALETTE
    - LIGHTBULB
    - CRYING_LAUGHING
    - MIND_BLOWN

    **Instructions:**
    1.  Create creative, memorable usernames for each user (e.g., PixelDreamer, ChromaVoid, EtherWeaver).
    2.  Messages should be concise, like real chat messages. Some can use emojis.
    3.  The conversation should feel supportive and reflective, touching on themes of art, emotion, and creativity.
    4.  **CRUCIAL:** Do not use any numbers or numerical digits in the chat messages to prevent any appearance of scams.
    5.  Optionally, include a \`stickerId\` from the list above. Use stickers sparingly (1-2 times in the log).
    6.  If you use a \`stickerId\`, the \`text\` property for that message MUST be an empty string. A message cannot have both text and a sticker.
    7.  Do not greet the user or break the fourth wall. You are only generating the chat log itself.
    8.  The output must be a valid JSON string representing an array of objects. Each object must have "username", "text", and an optional "stickerId" property.

    **Example Output Format:**
    [
      {"username": "SynthWaveSurfer", "text": "Wow, just saw a new '${moodName}' piece in the feed. The energy is unreal. ✨", "stickerId": null},
      {"username": "SolitudeSketcher", "text": "That's the mood I've been channeling all week. It's amazing how art can capture that feeling.", "stickerId": null},
      {"username": "PixelDreamer", "text": "", "stickerId": "MIND_BLOWN"},
      {"username": "CosmicBard", "text": "It's all about letting the emotion guide the prompt. Don't think, just feel.", "stickerId": null}
    ]
  `;
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            temperature: 0.9,
        }
    });
    
    return JSON.parse(response.text);

  } catch (error) {
    console.error("Error generating or parsing community chat:", error);
    throw new Error("The AI couldn't simulate a community chat right now. This can sometimes happen with new ideas. Please try again.");
  }
}