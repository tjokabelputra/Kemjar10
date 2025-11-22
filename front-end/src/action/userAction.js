import axios from 'axios';

const apiUrl = 'http://localhost:3000';

export async function login(email, password) {
  try {
    const response = await axios.get(`${apiUrl}/users/login`, {
      params: {
        email,
        password
      }
    });

    return response.data
  } 
  catch (error) {
    if (error.response?.data?.error) {
      throw new Error(error.response.data.error)
    }
    throw new Error('Failed to log in. Please try again.')
  }
}

export async function signup(full_name, citizen_id, birth_date, home_address, phone_number, email, password) {
    try{
        const response = await axios.post (`${apiUrl}/users/create`, {
            full_name,
            citizen_id,
            birth_date,
            home_address,
            phone_number,
            email,
            password
        })
        return response.data
    }
    catch (error) {
        if (error.response?.data?.error) {
        throw new Error(error.response.data.error)
        }
        throw new Error('Failed to create account. Please try again.')
    }
}