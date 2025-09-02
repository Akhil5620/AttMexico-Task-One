import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Navigation from './components/Navigation';
import LeftPanel from './components/LeftPanel';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css';
import MainContent from './components/MainContent';
import ChatBot from './components/ChatBot';

function App() {
  const [src, setSrc] = useState("https://www.wikipedia.org");

  return (
    <Router>
      <div className="App">
        <>
          <Navigation />
          {/* Left panel */}
          <div className="col-lg-3 left-panel ps-3">
            <div className="col-lg-12 chatbot-embedded-box">
              <ChatBot>
                <LeftPanel onSelect={setSrc} />
              </ChatBot>
            </div>
          </div>

          {/* Main content */}
          <div className="col-lg-9 main-content ps-3">
             <MainContent src={src} />
          </div>
        </>
      </div>
    </Router>
  );
}

export default App;
