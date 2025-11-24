import { GoogleGenAI, Modality } from "@google/genai";
import { IMAGE_MODEL } from '../constants';
import type { InputImage, PromptSophistication } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const enhancePrompt = async (prompt: string, mode: 'image' | 'video' | 'nano' | 'text_to_video', sophistication: PromptSophistication = 'Beginner'): Promise<string> => {
    if (!prompt) return '';

    let metaPrompt = '';
    switch (mode) {
        case 'nano':
            switch (sophistication) {
                case 'Advanced':
                    metaPrompt = `You are an AI assistant specializing in writing descriptive instructions for an image editing AI. 
                    Refine the user's request into a command that considers lighting, texture, and realism. 
                    For example, 'add sunglasses' becomes 'Add realistic, reflective aviator sunglasses that match the scene's lighting and cast a subtle shadow'. 
                    Return ONLY the refined instruction.
                    User's request: "${prompt}"`;
                    break;
                case 'Expert':
                    metaPrompt = `You are an AI assistant specializing in writing expert-level instructions for a generative in-painting AI. 
                    Refine the user's request into a highly detailed command specifying object properties, material, lighting interaction, and seamless integration with the background. 
                    For example, 'make it night' becomes 'Transform the scene to night, casting long, soft shadows from a visible off-camera moon. Add volumetric light rays piercing through the clouds and ensure accurate reflections of the darkened sky appear on any metallic or wet surfaces'.
                    Return ONLY the refined instruction.
                    User's request: "${prompt}"`;
                    break;
                case 'Beginner':
                default:
                    metaPrompt = `You are an AI assistant specializing in writing concise and clear instructions for an image editing AI. 
                    Refine the user's request into a direct command.
                    For example, if the user says 'can you put a funny hat on him', you should output 'Place a funny hat on his head'.
                    Return ONLY the refined instruction.
                    User's request: "${prompt}"`;
                    break;
            }
            break;
        case 'text_to_video':
            switch (sophistication) {
                case 'Advanced':
                    metaPrompt = `You are a creative assistant specializing in writing cinematic prompts for a video generation AI. 
                    Rewrite the user's idea into a shot description, incorporating specific camera movements (e.g., dolly zoom, crane shot, tracking shot), lens types (e.g., wide-angle, macro, 50mm prime lens), and lighting styles (e.g., chiaroscuro, golden hour, neon noir). 
                    Return ONLY the enhanced prompt.
                    User's idea: "${prompt}"`;
                    break;
                case 'Expert':
                    metaPrompt = `You are a professional prompt engineer for a state-of-the-art video synthesis AI. 
                    Rewrite the user's idea into a professional-grade shot description. 
                    Specify camera parameters (focal length, aperture, f-stop), detailed motion choreography, visual effects (VFX) elements (e.g., particle effects, lens flare, atmospheric fog), and specific color grading instructions (e.g., 'with a desaturated teal and orange color grade', 'emulating the look of Kodak Vision3 film stock'). 
                    Return ONLY the enhanced prompt.
                    User's idea: "${prompt}"`;
                    break;
                case 'Beginner':
                default:
                    metaPrompt = `You are a creative assistant specializing in writing prompts for generative AI.
                    Rewrite and enrich the following user's idea into a detailed, vivid, and imaginative prompt.
                    Focus on sensory details, atmosphere, composition, and style.
                    The final output should be suitable for an advanced AI video generator.
                    Return ONLY the enhanced prompt, without any introduction or explanation.
                    User's idea: "${prompt}"`;
                    break;
            }
            break;
        case 'video':
        case 'image':
        default:
            metaPrompt = `You are a creative assistant specializing in writing prompts for generative AI.
            Rewrite and enrich the following user's idea into a detailed, vivid, and imaginative prompt.
            Focus on sensory details, atmosphere, composition, and style.
            The final output should be suitable for an advanced AI ${mode === 'image' ? 'image' : 'video'} generator.
            Return ONLY the enhanced prompt, without any introduction or explanation.

            User's idea: "${prompt}"`;
            break;
    }

    try {
        // Add timeout for mobile devices (30 seconds)
        const timeoutPromise = new Promise((_, reject) =>
            setTimeout(() => reject(new Error('Request timed out. Please try again.')), 30000)
        );

        const apiPromise = ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: metaPrompt,
        });

        const response = await Promise.race([apiPromise, timeoutPromise]) as any;

        if (!response || !response.text) {
            throw new Error('Invalid response from AI service');
        }

        const enhancedPrompt = response.text.trim();

        if (!enhancedPrompt) {
            throw new Error('AI returned empty response');
        }

        return enhancedPrompt.replace(/^"(.*)"$/, '$1');

    } catch (error) {
        console.error("Error enhancing prompt:", error);
        // Throw the error so it can be handled by the UI
        throw error instanceof Error ? error : new Error('Failed to enhance prompt');
    }
};

export const generateImage = async (prompt: string, negativePrompt: string, aspectRatio: string, style: string): Promise<string> => {
    try {
        let finalPrompt = prompt;
        if (style && style.toLowerCase() !== 'none') {
            finalPrompt = `${prompt}, in a ${style.toLowerCase()} style`;
        }

        const config: {
            numberOfImages: number;
            outputMimeType: string;
            aspectRatio: "1:1" | "3:4" | "4:3" | "9:16" | "16:9";
            negativePrompt?: string;
        } = {
            numberOfImages: 1,
            outputMimeType: 'image/jpeg',
            aspectRatio: aspectRatio as "1:1" | "3:4" | "4:3" | "9:16" | "16:9",
        };

        if (negativePrompt) {
            config.negativePrompt = negativePrompt;
        }

        const response = await ai.models.generateImages({
            model: IMAGE_MODEL,
            prompt: finalPrompt,
            config,
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
            return `data:image/jpeg;base64,${base64ImageBytes}`;
        } else {
            throw new Error("No image was generated.");
        }
    } catch (error) {
        console.error("Error generating image:", error);
        throw new Error(error instanceof Error ? error.message : "An unknown error occurred during image generation.");
    }
};

export const editImage = async (prompt: string, image: InputImage): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: IMAGE_MODEL,
            contents: {
                parts: [
                    { inlineData: { data: image.base64, mimeType: image.type } },
                    { text: prompt },
                ],
            },
            config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
            },
        });

        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
            }
        }

        throw new Error("The AI did not return an edited image. This can happen if the request is not feasible or violates content policy.");
    } catch (error) {
        console.error("Error editing image:", error);
        throw new Error(error instanceof Error ? error.message : "An unknown error occurred during image editing.");
    }
}

const createVideoFinalPrompt = (prompt: string, cinematicMotion: string, deflicker: boolean, videoDuration: string): string => {
    let finalPrompt = prompt;
    if (videoDuration) {
        finalPrompt = `${finalPrompt}. The video should be approximately ${videoDuration} seconds long.`;
    }
    if (cinematicMotion && cinematicMotion.toLowerCase() !== 'none') {
        finalPrompt = `${finalPrompt}. Create the video with ${cinematicMotion}.`;
    }
    if (deflicker) {
        finalPrompt = `${finalPrompt}. Apply deflicker processing for a smooth, high-quality result.`;
    }
    return finalPrompt;
};

const pollForVideoResult = async (initialOperation: any, onProgress: (message: string) => void): Promise<string> => {
    let operation = initialOperation;
    let pollCount = 0;
    while (!operation.done) {
        onProgress(`Processing video (pass ${++pollCount})...`);
        await new Promise(resolve => setTimeout(resolve, 10000)); // Wait 10 seconds before polling again
        operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    onProgress("Finalizing video...");
    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;

    if (!downloadLink) {
        throw new Error("Video generation completed, but no download link was found.");
    }

    const videoUrlWithKey = `${downloadLink}&key=${process.env.API_KEY}`;
    const videoResponse = await fetch(videoUrlWithKey);

    if (!videoResponse.ok) {
        throw new Error(`Failed to fetch the generated video. Status: ${videoResponse.statusText}`);
    }

    const videoBlob = await videoResponse.blob();
    return URL.createObjectURL(videoBlob);
}

export const generateVideo = async (prompt: string, image: InputImage, cinematicMotion: string, deflicker: boolean, videoDuration: string, onProgress: (message: string) => void): Promise<string> => {
    try {
        const finalPrompt = createVideoFinalPrompt(prompt, cinematicMotion, deflicker, videoDuration);

        onProgress("Initiating video generation...");
        const operation = await ai.models.generateVideos({
            model: IMAGE_MODEL,
            prompt: finalPrompt,
            image: {
                imageBytes: image.base64,
                mimeType: image.type,
            },
            config: {
                numberOfVideos: 1,
            }
        });

        return await pollForVideoResult(operation, onProgress);

    } catch (error) {
        console.error("Error generating video:", error);
        throw new Error(error instanceof Error ? error.message : "An unknown error occurred during video generation.");
    }
};


export const generateVideoFromText = async (prompt: string, cinematicMotion: string, deflicker: boolean, videoDuration: string, onProgress: (message: string) => void): Promise<string> => {
    try {
        const finalPrompt = createVideoFinalPrompt(prompt, cinematicMotion, deflicker, videoDuration);

        onProgress("Initiating video generation...");
        const operation = await ai.models.generateVideos({
            model: IMAGE_MODEL,
            prompt: finalPrompt,
            config: {
                numberOfVideos: 1,
            }
        });

        return await pollForVideoResult(operation, onProgress);

    } catch (error) {
        console.error("Error generating video from text:", error);
        throw new Error(error instanceof Error ? error.message : "An unknown error occurred during video generation from text.");
    }
};