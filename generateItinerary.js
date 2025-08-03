require('dotenv').config();
const axios = require('axios');
const getBearerToken = require('./getFreshToken'); // ✅

const generateItinerary = async (from, to, dates, interests, budget) => {
  const prompt = `Generate a 3-day travel itinerary from ${from} to ${to} between ${dates}, focused on interests like ${interests.join(', ')}, and budget is ${budget}. Include top attractions, travel tips, and meals.`;

  try {
    const token = await getBearerToken(); // ✅ get fresh token
    if (!token) {
      throw new Error("Failed to get bearer token");
    }

    const response = await axios.post(
      'https://us-south.ml.cloud.ibm.com/ml/v1/text/chat?version=2023-05-29',
      {
        model_id: 'ibm/granite-3-3-8b-instruct',
        project_id: process.env.IBM_PROJECT_ID,
        messages: [
          {
            role: 'system',
            content: 'You are a helpful travel planner assistant.',
          },
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: prompt,
              },
            ],
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${token}`, // ✅ fresh token used
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error('❌ IBM Granite API error:', error.response?.data || error.message);
    return { error: 'Failed to fetch AI itinerary' };
  }
};

module.exports = generateItinerary;
