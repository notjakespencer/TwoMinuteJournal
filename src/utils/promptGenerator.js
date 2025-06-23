import { Configuration, OpenAIApi } from 'openai';

// Initialize OpenAI configuration
const configuration = new Configuration({
  apiKey: process.env.EXPO_PUBLIC_OPENAI_API_KEY,
});

const openai = new OpenAIApi(configuration);

export const generatePrompt = async () => {
  try {
    const response = await openai.createChatCompletion({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a thoughtful journal prompt generator. Generate a single, engaging, and reflective prompt that encourages self-discovery and mindfulness. Keep it concise and personal."
        },
        {
          role: "user",
          content: "Generate a unique journal prompt for today."
        }
      ],
      max_tokens: 100,
      temperature: 0.7,
    });

    return response.data.choices[0].message.content.trim();
  } catch (error) {
    console.error('Error generating prompt:', error);
    // Fallback prompts in case of API failure
    return getFallbackPrompt();
  }
};

// Fallback prompts in case the API call fails
const fallbackPrompts = [
  "What made you smile today?",
  "What's one thing you're grateful for?",
  "What's a small win you had today?",
  "What's something you're looking forward to?",
  "What's a challenge you overcame today?",
  "What's a moment today that you want to remember?",
  "What's something you learned about yourself today?",
  "What's a kind gesture you witnessed or performed today?",
  "What's one thing you'd like to improve tomorrow?",
  "What's a small detail that brought you joy today?"
];

const getFallbackPrompt = () => {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
  return fallbackPrompts[dayOfYear % fallbackPrompts.length];
}; 