import React from 'react';
import logo from './logo.svg';
import { Reddit } from './reddit/reddit';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <Reddit />
      </header>
    </div>
  );
}

export default App;
