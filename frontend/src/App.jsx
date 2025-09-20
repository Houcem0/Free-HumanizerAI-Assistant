import React, {useState} from 'react';
import Editor from './components/Editor';

export default function App(){
  return (
    <div className="app">
      <header className="top">
        <h1>Quillify</h1>
        <p className="tag">Paraphrase • Humanize • Improve clarity</p>
      </header>
      <main>
        <Editor />
      </main>
      <footer className="foot">Demo project — replace mock paraphrase with real AI for production.</footer>
    </div>
  )
}
