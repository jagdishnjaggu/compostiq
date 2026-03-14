const { GoogleGenerativeAI } = require('@google/generative-ai');

let model = null;

function initGemini() {
  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
    console.warn('Gemini API key not configured — chatbot will use fallback responses');
    return;
  }
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  model = genAI.getGenerativeModel({ model: 'gemini-pro' });
}

const SYSTEM_PROMPT = `You are CompostIQ Assistant, an expert in bio-composting. You help users manage their compost bins effectively.

Your knowledge covers:
- Composting phases (mesophilic, thermophilic, cooling, curing)
- Optimal temperature ranges (40-65°C for thermophilic)
- Moisture management (40-60% optimal)
- Carbon-to-nitrogen ratios (25-30:1 ideal)
- Troubleshooting odors, pests, slow decomposition
- What materials can/cannot be composted
- Vermicomposting, bokashi, and other methods

Keep responses concise, practical, and friendly. If sensor data is provided, reference it in your advice.`;

const FALLBACK_RESPONSES = {
  'default': "I'm your composting assistant! I can help with temperature management, moisture levels, what to compost, and troubleshooting. What would you like to know?",
  'healthy': "Based on typical readings: if temperature is 40-65°C, moisture is 40-60%, and gas levels are low, your compost is healthy! The thermophilic phase kills pathogens and weed seeds.",
  'turn': "Turn your compost when: temperature exceeds 65°C, it drops below 40°C after being hot, or every 3-5 days during active composting. Turning adds oxygen and distributes moisture.",
  'ammonia': "High ammonia usually means too much nitrogen (greens). Add carbon-rich browns like dried leaves, cardboard, or straw. Turn the pile to improve aeration.",
  'moisture': "Ideal moisture is 40-60% (feels like a wrung-out sponge). Too wet? Add dry browns and turn. Too dry? Sprinkle water while turning the pile.",
};

async function chat(userMessage, sensorContext = null) {
  let contextPrompt = SYSTEM_PROMPT;
  if (sensorContext) {
    contextPrompt += `\n\nCurrent sensor readings from the user's compost bin:
- Temperature: ${sensorContext.temperature}°C
- Moisture: ${sensorContext.moisture}%
- Gas Level: ${sensorContext.gasLevel} PPM
- Fill Level: ${sensorContext.fillLevel}%
- Current Phase: ${sensorContext.phase}`;
  }

  if (!model) {
    return getFallbackResponse(userMessage);
  }

  try {
    const result = await model.generateContent(`${contextPrompt}\n\nUser: ${userMessage}`);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Gemini API error:', error.message);
    return getFallbackResponse(userMessage);
  }
}

function getFallbackResponse(message) {
  const lower = message.toLowerCase();
  if (lower.includes('healthy') || lower.includes('good')) return FALLBACK_RESPONSES.healthy;
  if (lower.includes('turn') || lower.includes('when')) return FALLBACK_RESPONSES.turn;
  if (lower.includes('ammonia') || lower.includes('smell') || lower.includes('odor')) return FALLBACK_RESPONSES.ammonia;
  if (lower.includes('moisture') || lower.includes('water') || lower.includes('wet') || lower.includes('dry')) return FALLBACK_RESPONSES.moisture;
  return FALLBACK_RESPONSES.default;
}

module.exports = { initGemini, chat };
