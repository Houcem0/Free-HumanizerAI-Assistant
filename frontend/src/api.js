import axios from 'axios';
const API = (process.env.REACT_APP_API_URL || 'http://localhost:4000') + '/api/paraphrase';
export async function paraphrase(text, mode='standard'){
  const res = await axios.post(API, { text, mode });
  return res.data;
}
