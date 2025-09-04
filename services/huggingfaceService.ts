import { HfInference } from "@huggingface/inference";
import type { InputImage } from '../types';

const HF_TOKEN = process.env.HF_TOKEN;

if (!HF_TOKEN) {
    throw new Error("HF_TOKEN environment variable is not set");
}

const hf = new HfInference(HF_TOKEN);

// NOTE: API token is bundled client-side. For production move all HF calls to a backend to avoid exposing the token.

const IMAGE_MODEL = "black-forest-labs/FLUX.1-schnell";
const VIDEO_MODEL_HF = "modelscope/zeroscope-v2-576w"; // May not be deployed; we check below.

async function assertModelAvailable(model: string): Promise<void> {
    try {
        const res = await fetch(`https://huggingface.co/api/models/${model}`, {
            headers: { Authorization: `Bearer ${HF_TOKEN}` }
        });
        if (!res.ok) {
            if (res.status === 401 || res.status === 403) {
                throw new Error(`Access denied for model "${model}". Token lacks permission or license not accepted.`);
            }
            if (res.status === 404) {
                throw new Error(`Model "${model}" not found or not deployed to an Inference Provider.`);
            }
            throw new Error(`Model check failed (${res.status} ${res.statusText}).`);
        }
        const meta = await res.json();
        // Heuristic: if no pipeline tag includes video and we are about to do video, warn later in caller.
        (meta as any)._pipelines = meta.pipeline_tag ? [meta.pipeline_tag] : meta.tags || [];
    } catch (e) {
        if (e instanceof Error) throw e;
        throw new Error(`Unknown error while verifying model ${model}`);
    }
}

function wrapBlobToDataUrl(response: unknown, op: string): Promise<string> {
    if (typeof response === 'string') return Promise.resolve(response);
    if (response instanceof Blob) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(response);
        });
    }
    return Promise.reject(new Error(`Unexpected response type from ${op}`));
}

export const generateImageHuggingFace = async (prompt: string): Promise<string> => {
    try {
        const response: unknown = await hf.textToImage({ model: IMAGE_MODEL, inputs: prompt });
        return await wrapBlobToDataUrl(response, 'textToImage');
    } catch (error) {
        console.error("Error generating image with Hugging Face:", error);
        throw new Error(error instanceof Error ? error.message : "Image generation failed.");
    }
};

export const generateVideoFromTextHuggingFace = async (prompt: string): Promise<string> => {
    try {
        await assertModelAvailable(VIDEO_MODEL_HF);
        const response = await hf.textToVideo({ model: VIDEO_MODEL_HF, inputs: prompt });
        return await wrapBlobToDataUrl(response, 'textToVideo');
    } catch (error) {
        const baseMsg = error instanceof Error ? error.message : String(error);
        if (/not deployed|Access denied|not found/i.test(baseMsg)) {
            throw new Error(baseMsg + '\nTroubleshooting:\n 1. Visit https://huggingface.co/' + VIDEO_MODEL_HF + ' and ensure it shows an Inference Provider.\n 2. If none, pick another deployed text-to-video model or use a paid Inference Endpoint.\n 3. Optionally revert to Google video generation (requires billing).');
        }
        if (/HTTP|fetch/i.test(baseMsg)) {
            throw new Error('Network / provider HTTP error calling video model. Possible causes: rate limit, provider down, or CORS. Original: ' + baseMsg);
        }
        throw new Error(baseMsg);
    }
};

export const generateVideoFromImageHuggingFace = async (image: InputImage): Promise<string> => {
    try {
        await assertModelAvailable(VIDEO_MODEL_HF);
        const fetchRes = await fetch(image.base64);
        const imageBlob = await fetchRes.blob();
        const response = await hf.imageToVideo({ model: VIDEO_MODEL_HF, inputs: imageBlob });
        return await wrapBlobToDataUrl(response, 'imageToVideo');
    } catch (error) {
        const baseMsg = error instanceof Error ? error.message : String(error);
        if (/not deployed|Access denied|not found/i.test(baseMsg)) {
            throw new Error(baseMsg + '\n(While trying image-to-video)');
        }
        throw new Error(baseMsg);
    }
};
