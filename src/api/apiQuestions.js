import axios from 'axios';
import { BASE_API_URL } from '../constants/constants';

export const getQuestions = async (params = {}) => {
  try {
    const response = await axios.get(`${BASE_API_URL}/questions/public-questions`, {
      params,
    });
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const getSkills = async (params = {}) => {
  try {
    const response = await axios.get(`${BASE_API_URL}/skills/`, { params });
    return response.data.data;
  } catch (error) {
    console.log(error);
  }
};

export const getSpecializations = async (params = {}) => {
  try {
    const response = await axios.get(`${BASE_API_URL}/specializations/`, { params });
    return response.data.data;
  } catch (error) {
    console.log(error);
  }
};

export const getQuestion = async (params = {}) => {
  try {
    const response = await axios.get(`${BASE_API_URL}/questions/by-slug/${params.slug}`);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};
export const getSlugs = async (params = {}) => {
  try {
    const response = await axios.get(`${BASE_API_URL}/questions/slugs`, { params });
    return response.data;
  } catch (error) {
    console.log(error);
  }
};
