import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} from "@google/generative-ai";

async function runChat(prompt) {
  // Validate input
  if (typeof prompt !== "string" || prompt.trim() === "") {
    throw new Error("Prompt must be a non-empty string");
  }

  try {
    
    const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "AIzaSyAVtCkNeDT1W8npOUwvIXtm4eZXI3Cao5U";
    const genAI = new GoogleGenerativeAI(API_KEY);

    
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.0-flash" 
    });

    const generationConfig = {
      temperature: 0.9,
      topK: 1,
      topP: 1,
      maxOutputTokens: 2048,
    };

    const safetySettings = [
      {
        category: HarmCategory.HARM_CATEGORY_HARASSMENT,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
      {
        category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
      {
        category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
      {
        category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
    ];

    const result = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
      generationConfig,
      safetySettings,
    });

    // Check if response exists
    if (!result || !result.response) {
      throw new Error("No response received from Gemini API");
    }

    const response = result.response;
    
    // Check if text() method exists and returns content
    const textResponse = response.text();
    if (!textResponse) {
      throw new Error("Empty response from Gemini API");
    }

    console.log("Gemini Response:", textResponse);
    return textResponse;

  } catch (error) {
    console.error("Error in runChat:", error);
    
    // Handle specific error types
    if (error.message?.includes("API key")) {
      throw new Error("Invalid API key. Please check your Gemini API key.");
    } else if (error.message?.includes("quota")) {
      throw new Error("API quota exceeded. Please try again later.");
    } else if (error.message?.includes("blocked")) {
      throw new Error("Content was blocked by safety filters. Please rephrase your prompt.");
    } else {
      throw new Error(`Gemini API Error: ${error.message}`);
    }
  }
}

export default runChat;
