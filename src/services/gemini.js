import { SYSTEM_PROMPT, buildUserPrompt } from '../utils/promptTemplate';

/**
 * Sends a prompt optimization request to the Google Gemini API.
 * 
 * @param {Object} params
 * @param {string} params.prompt - The raw user prompt
 * @param {string} params.category - Category context (e.g. 'Coding')
 * @param {string} params.creativity - Creativity level ('low', 'medium', 'high')
 * @param {string} params.length - Output length selection ('short', 'medium', 'detailed')
 * 
 * @returns {Promise<Object>} Object containing optimizedPrompt, explanation array, and tips array
 */
export async function optimizePrompt({ prompt, category, creativity, length }) {
  // Load the API key from Vite environment
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  // Validate API key presence
  if (!apiKey || apiKey === 'YOUR_API_KEY') {
    throw new Error(
      'Gemini API key is not configured. Please add a valid "VITE_GEMINI_API_KEY" to your .env file in the project root.'
    );
  }

  // Map creativity level to temperature
  let temperature = 0.7; // default (medium)
  if (creativity === 'low') {
    temperature = 0.2;
  } else if (creativity === 'high') {
    temperature = 1.0;
  }

  // We use gemini-2.5-flash as the primary, fast text model
  const model = 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  // Prepare the Gemini API payload with systemInstruction and JSON output type
  const payload = {
    contents: [
      {
        parts: [
          {
            text: buildUserPrompt(prompt, category, length)
          }
        ]
      }
    ],
    systemInstruction: {
      parts: [
        {
          text: SYSTEM_PROMPT
        }
      ]
    },
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: temperature
    }
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    // Handle non-OK HTTP status codes
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage =
        errorData.error?.message ||
        `API request failed with status code ${response.status}.`;
      throw new Error(errorMessage);
    }

    const data = await response.json();
    
    // Check if the response contains content
    const textResult = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!textResult) {
      throw new Error('Gemini API returned an empty response. Please try again.');
    }

    // Try parsing the text result as JSON
    try {
      const parsed = JSON.parse(textResult.trim());
      
      // Ensure the returned JSON adheres to the expected format
      return {
        optimizedPrompt: parsed.optimizedPrompt || '',
        explanation: Array.isArray(parsed.explanation) ? parsed.explanation : [],
        tips: Array.isArray(parsed.tips) ? parsed.tips : []
      };
    } catch (parseErr) {
      console.error('Gemini returned invalid JSON string:', textResult);
      throw new Error(
        'Failed to parse optimized result. Gemini did not return a valid structured JSON output.'
      );
    }
  } catch (error) {
    console.error('optimizePrompt API Error:', error.message);
    throw error;
  }
}
