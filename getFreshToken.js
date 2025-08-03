const axios = require('axios');
require('dotenv').config();

const getBearerToken = async () => {
  try {
    const response = await axios.post(
      'https://iam.cloud.ibm.com/identity/token',
      new URLSearchParams({
        'grant_type': 'urn:ibm:params:oauth:grant-type:apikey',
        'apikey': process.env.IBM_API_KEY,
      }),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      }
    );

    return response.data.access_token;
  } catch (err) {
    console.error('❌ Error fetching token:', err.response?.data || err.message);
    return null;
  }
};

module.exports = getBearerToken;
