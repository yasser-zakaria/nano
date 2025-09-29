
import { GoogleGenAI, Modality } from "@google/genai";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const model = 'gemini-2.5-flash-image-preview';

const fileToGenerativePart = (base64: string, mimeType: string) => {
    return {
        inlineData: {
            data: base64,
            mimeType,
        },
    };
};

export const editImageWithNanoBanana = async (
    imageBase64: string,
    mimeType: string,
    prompt: string
): Promise<string> => {
    try {
        const imagePart = fileToGenerativePart(imageBase64, mimeType);
        const textPart = { text: prompt };

        const response = await ai.models.generateContent({
            model: model,
            contents: {
                parts: [imagePart, textPart],
            },
            config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
            },
        });

        // The response can contain multiple parts, we need to find the image part.
        const imageResponsePart = response.candidates?.[0]?.content?.parts?.find(
            (part) => part.inlineData
        );

        if (imageResponsePart?.inlineData) {
            const { data: newBase64, mimeType: newMimeType } = imageResponsePart.inlineData;
            return `data:${newMimeType};base64,${newBase64}`;
        }
        
        // If no image is returned, the model might have sent a text response (e.g., a safety refusal).
        const textResponse = response.text;
        if (textResponse) {
            // Throw an error with the model's text response.
            throw new Error(textResponse);
        }

        // If there's no image and no text, it's an unexpected response structure.
        throw new Error("لم يتم العثور على صورة في استجابة النموذج.");

    } catch (error) {
        console.error(`Error editing image with Gemini for prompt "${prompt}":`, error);
        const errorMessage = error instanceof Error ? error.message : String(error);
        throw new Error(`فشل في تعديل الصورة: ${errorMessage}`);
    }
};
