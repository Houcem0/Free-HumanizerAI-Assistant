import React, {useState} from 'react';
import {paraphrase} from '../api';

export default function Editor(){
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e){
    e && e.preventDefault();
    if (!text.trim()) return alert('Enter some text to paraphrase');
    setLoading(true);
    try{
      const data = await paraphrase(text, 'standard');
      setResult(data.paraphrase || 'No output');
    }catch(err){
      console.error(err);
      alert('Error contacting backend. Make sure backend is running.');
    }finally{
      setLoading(false);
    }
  }

  return (
    <div>
      <form onSubmit={onSubmit}>
        <label>Input text</label>
        <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Paste or write text here..." />
        <div className="controls">
          <button type="submit">{loading? 'Working...' : 'Paraphrase'}</button>
          <button type="button" onClick={()=>{ setText('') }}>Clear</button>
        </div>
      </form>

      <div className="result">
        <h3>Paraphrased output</h3>
        <div style={{whiteSpace:'pre-wrap',minHeight:80}}>{result || <span style={{color:'#9aa2ad'}}>No result yet</span>}</div>
      </div>
    </div>
  )
}
