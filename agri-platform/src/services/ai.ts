import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

let genAI: GoogleGenerativeAI | null = null;

if (API_KEY) {
    genAI = new GoogleGenerativeAI(API_KEY);
}

export interface CropRecommendation {
    name: string;
    yield: string;
    score: number;
    reason: string;
    duration: string;
}

export const generateCropPlan = async (location: string, soilType: string, landSize: string): Promise<CropRecommendation[]> => {
    if (!genAI) {
        console.warn("Gemini API Key missing");
        // Mock response for demo if key is missing
        return [
            { name: "Wheat", yield: "4 tons/ha", score: 95, reason: "Excellent for current cool season and loamy soil.", duration: "120 days" },
            { name: "Mustard", yield: "1.5 tons/ha", score: 88, reason: "Low water requirement, good market price.", duration: "90 days" },
            { name: "Chickpea", yield: "1.2 tons/ha", score: 82, reason: "Nitrogen fixing, improvements soil health.", duration: "100 days" }
        ];
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const prompt = `Act as an expert agronomist. I have a farm with the following details:
    - Location: ${location}
    - Soil Type: ${soilType}
    - Land Size: ${landSize}

    Please recommend the 3 best crops to grow right now based on the location's typical climate for this season.
    For each crop, provide:
    1. Crop Name
    2. Estimated Yield
    3. Suitability Score (0-100)
    4. Short reason why (1 sentence)
    5. Duration (days)

    Return the response ONLY as a valid JSON array of objects with keys: name, yield, score, reason, duration. Do not add markdown formatting or code blocks.`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean up if model adds markdown
        const cleanText = text.replace(/```json|```/g, '').trim();
        return JSON.parse(cleanText);
    } catch (error) {
        console.error("AI Generation Error:", error);
        throw new Error("Failed to generate plan");
    }
}

export interface DiseaseAnalysis {
    diagnosis: string;
    confidence: number;
    treatment: string;
    prevention: string;
}

// Helper to convert file to base64
async function fileToGenerativePart(file: File): Promise<{ inlineData: { data: string; mimeType: string } }> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            const base64String = reader.result as string;
            // remove data:image/jpeg;base64, prefix
            const base64Data = base64String.split(',')[1];
            resolve({
                inlineData: {
                    data: base64Data,
                    mimeType: file.type,
                },
            });
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

export const analyzePlantDisease = async (imageFile: File): Promise<DiseaseAnalysis> => {
    if (!genAI) {
        console.warn("Gemini API Key missing");
        return {
            diagnosis: "Late Blight (Mock)",
            confidence: 0.89,
            treatment: "Apply fungicide containing mancozeb.",
            prevention: "Ensure proper spacing between plants."
        };
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" }); // Use Flash for vision

        const imagePart = await fileToGenerativePart(imageFile);

        const prompt = `Analyze this plant image for diseases. 
    Identify the disease (if any) or state "Healthy".
    Provide:
    1. Diagnosis
    2. Confidence Score (0.0 to 1.0)
    3. Treatment Recommendation
    4. Prevention Advice

    Return the response ONLY as a valid JSON object with keys: diagnosis, confidence, treatment, prevention. Do not add markdown.`;

        const result = await model.generateContent([prompt, imagePart]);
        const response = await result.response;
        const text = response.text();

        const cleanText = text.replace(/```json|```/g, '').trim();
        return JSON.parse(cleanText);
    } catch (error) {
        console.error("Vision AI Error:", error);
        throw new Error("Failed to analyze image");
    }
}
