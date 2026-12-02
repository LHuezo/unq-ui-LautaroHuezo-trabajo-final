import {api} from './api'

export const validateWord = async (word) => {
  const cleanWord = word.trim();

  const response = await api.get(`/api/validate?word=${cleanWord}`);

  return response.data

};