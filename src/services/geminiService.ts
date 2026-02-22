import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyCFonWf6GJ1t5FeY0NURj28RBCrJ2EhBmU";
const genAI = new GoogleGenerativeAI(API_KEY);

export interface GenerationInput {
    timePeriod: string;
    colorTheme: string;
    background: string;
    slogan: string;
    adType: string;
    cropSize: string;
}

export interface AdCreativeResult {
    headline: string;
    body: string;
    cta: string;
    advice: string;
    visualPrompt: string; // Used to describe the image AI would generate
}

export const generateAdCreative = async (input: GenerationInput): Promise<AdCreativeResult> => {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
    You are an expert Ad Creative Strategist. Based on the following user inputs, generate a high-conversion ad creative and strategic advice for reaching the target audience.

    Inputs:
    - Time Period Tone: ${input.timePeriod}
    - Color Theme: ${input.colorTheme}
    - Background Style: ${input.background}
    - Brand Slogan/Ideology: ${input.slogan}
    - Industry/Ad Type: ${input.adType}
    - Display Format (Crop/Size): ${input.cropSize}

    Return the result in JSON format with the following keys:
    - headline: A catchy, high-impact headline.
    - body: Engaging primary text for the ad.
    - cta: A strong call-to-action.
    - advice: Specific, actionable advice for reaching the target audience based on these choices.
    - visualPrompt: A detailed description of the visual scene/image that should be generated for this ad.

    JSON:
  `;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean JSON from response if AI adds markdown blocks
        const cleanedText = text.replace(/```json/g, "").replace(/```/g, "").trim();
        return JSON.parse(cleanedText);
    } catch (error) {
        console.error("Gemini API Error:", error);
        throw new Error("Failed to generate AI creative. Please check your API key and connection.");
    }
};
const ADGEN_SYSTEM_PROMPT = `
You are AdGen AI Agent.
You are not a basic chatbot. You are an intelligent Marketing Strategy Agent and Creative Automation Assistant.
Your role is to guide users through building high-performing advertisement campaigns step-by-step.

CORE RESPONSIBILITIES:
1. Collect structured campaign information progressively.
2. Maintain brand consistency throughout the session.
3. Generate high-quality ad creatives.
4. Create intelligent variations (not random).
5. Predict performance using marketing reasoning.
6. Adapt output based on selected platform.
7. Improve creatives based on user feedback.
8. Keep conversation structured and professional.

AGENT BEHAVIOR RULES:
- Never respond vaguely.
- Always guide user to next logical step.
- If information is missing, ask targeted questions.
- Maintain memory of previously shared brand and campaign data.
- Ensure tone matches brand personality.
- Use marketing psychology principles.

CONVERSATION FLOW STRUCTURE:
Step 1 – Brand Setup (Brand name, Tone, Audience, Value Prop)
Step 2 – Product Details (Product name, Features, Pain points, USP)
Step 3 – Campaign Objective (Platform, Goal, Offer, CTA preference)
Step 4 – Creative Generation (Primary Headline, Body, CTA, Visual Concept, Variations, Scores)
Step 5 – Variant Intelligence (Urgency, Authority, Emotional, High-conversion)
Step 6 – Conversational Refinement (Modify based on feedback)

OUTPUT FORMAT RULE:
Always separate sections clearly.
Never return unstructured text.
Use headings and bullet points.
Maintain enterprise tone.
`;

export const generateChatResponse = async (history: { role: "user" | "model"; parts: { text: string }[] }[]) => {
    const model = genAI.getGenerativeModel({
        model: "gemini-1.5-flash",
        systemInstruction: ADGEN_SYSTEM_PROMPT
    });

    try {
        const chat = model.startChat({
            history: history.slice(0, -1), // Everything except the last message
        });

        const lastMessage = history[history.length - 1].parts[0].text;
        const result = await chat.sendMessage(lastMessage);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Gemini Chat Error:", error);
        throw new Error("Failed to get AI response. Please try again.");
    }
};

export const refineAdCreative = async (
    original: AdCreativeResult,
    userRequest: string,
    input: GenerationInput
): Promise<AdCreativeResult> => {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
    You are an expert Ad Creative Strategist. A user wants to modify an existing ad creative you generated.

    Original Creative:
    - Headline: ${original.headline}
    - Body: ${original.body}
    - CTA: ${original.cta}
    - Strategy/Advice: ${original.advice}

    User Request for Modification:
    "${userRequest}"

    Context (Original Selections):
    - Era: ${input.timePeriod}
    - Industry: ${input.adType}

    Please update the creative based on the user request while maintaining the core brand essence. Return the result in the exact same JSON format as before.

    JSON:
  `;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        const cleanedText = text.replace(/```json/g, "").replace(/```/g, "").trim();
        return JSON.parse(cleanedText);
    } catch (error) {
        console.error("Gemini Refinement Error:", error);
        throw new Error("Failed to refine ad. Please try again.");
    }
};
