import axios from 'axios';

const apiUrl = 'http://localhost:3000';

export async function extractDetail(token) {
  try {
    const response = await axios.get(`${apiUrl}/detail/get`, {
      params: { token }
    });

    return response.data;
  } catch (error) {
    if (error.response?.data?.error) {
      throw new Error(error.response.data.error);
    }
    throw new Error('Failed to extract data. Please try again.');
  }
}