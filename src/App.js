import React from 'react';

import SearchCities from './SearchCities';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="appHeader">
        <h1 className="appTitle">Know Air Quality Index</h1>
        <div className="appSubtitle">Search your city and get live AQI readings — friendly and easy to read</div>
      </header>

      <main className="appContent">
        <SearchCities />
      </main>
    </div>
  );
}

export default App;
