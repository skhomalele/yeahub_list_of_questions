import axios from 'axios';

export const getQuestions = async () => {
  try {
    const response = await axios.get('https://api.yeatwork.ru/questions/public-questions');
    return response.data.data;
  } catch (error) {
    console.log(error);
  }
};

// разобраться позже, сейчас просто для questionfilter сюда делаю

export const getSkills = async () => {
  try {
    const response = await axios.get('https://api.yeatwork.ru/skills/');
    console.log(response.data);
    return response.data.data;
  } catch (error) {
    console.log(error);
  }
};

export const getSpecializations = async () => {
  try {
    const response = await axios.get('https://api.yeatwork.ru/specializations/');
    console.log(response.data.data);
    return response.data.data;
  } catch (error) {
    console.log(error);
  }
};
