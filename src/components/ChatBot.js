import React, { useState, useRef, useEffect, Children } from 'react';
import './ChatBot.css';


// Simple chat message component
const ChatMessage = ({ message, isAgent }) => {
  return (
    <div className={`chat-message ${isAgent ? 'agent-message' : 'user-message'}`}>
      <div className="message-content">
        {message}
      </div>
      <div className="message-timestamp">
        {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </div>
    </div>
  );
};

// Chat input component
const ChatInput = ({ onSendMessage, disabled }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() && !disabled) {
      onSendMessage(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="chat-input-form">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Type your message..."
        className="chat-input"
        disabled={disabled}
      />
      <button 
        type="submit" 
        className="send-button"
        disabled={disabled || !inputValue.trim()}
      >
        Send
      </button>
    </form>
  );
};

// Main ChatBot component
const ChatBot = ({ 
  agentName = "Assistant",
  welcomeMessage = "Hello! Please select from the options below",
  float = false,
  onMessageSent,
  className = "",
  children
}) => {
  const [isOpen, setIsOpen] = useState(!float);
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Initialize with welcome message
  useEffect(() => {
    if (welcomeMessage) {
      setMessages([{
        id: 1,
        text: welcomeMessage,
        isAgent: true,
        timestamp: new Date()
      }]);
    }
  }, [welcomeMessage]);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (messageText) => {
    const userMessage = {
      id: Date.now(),
      text: messageText,
      isAgent: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Call the callback if provided
    if (onMessageSent) {
      onMessageSent(messageText);
    }

    // Simulate agent response (replace with actual API call)
    setTimeout(() => {
      const agentResponse = {
        id: Date.now() + 1,
        text: getAgentResponse(messageText),
        isAgent: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, agentResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  // Simple response generator (replace with actual AI/API integration)
  const getAgentResponse = (userMessage) => {
    const responses = [
      "That's an interesting question! Let me help you with that.",
      "I understand what you're asking. Here's what I think...",
      "Thanks for your message! I'm here to assist you.",
      "Let me process that information and get back to you.",
      "I appreciate you reaching out. How else can I help?",
      "That's a great point! Let me provide some more details.",
    ];
    
    // Simple keyword-based responses
    const lowerMessage = userMessage.toLowerCase();
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return "Hello! Nice to meet you. What can I help you with today?";
    }
    if (lowerMessage.includes('help')) {
      return "I'm here to help! You can ask me questions about various topics, and I'll do my best to assist you.";
    }
    if (lowerMessage.includes('thank')) {
      return "You're welcome! Is there anything else I can help you with?";
    }
    
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  if (float) {
    return (
      <div className={`chatbot-float ${className}`}>
        {!isOpen && (
          <button className="chat-toggle-button" onClick={toggleChat}>
            💬
          </button>
        )}
        {isOpen && (
          <div className="chat-container">
            <div className="chat-header">
              <span className="agent-name">{agentName}</span>
              <button className="close-button" onClick={toggleChat}>
                ×
              </button>
            </div>
            <div className="chat-messages">
              {messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  message={message.text}
                  isAgent={message.isAgent}
                />
              ))}
              {isTyping && (
                <div className="typing-indicator">
                  <div className="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <span className="typing-text">{agentName} is typing...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            <ChatInput 
              onSendMessage={handleSendMessage}
              disabled={isTyping}
            />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`chatbot-embedded ${className}`}>
      <div className="chat-container">
        <div className="chat-header">
          <span className="agent-name">{agentName}</span>
        </div>
        <div className="chat-messages">
          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message.text}
              isAgent={message.isAgent}
            />
          ))}
          {isTyping && (
            <div className="typing-indicator">
              <div className="typing-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span className="typing-text">{agentName} is typing...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
       {children && (
       <div className="chatbot-children">
        {children}
       </div>
      )}
        <ChatInput 
          onSendMessage={handleSendMessage}
          disabled={isTyping}
        />
      </div>
    </div>
  );
};

export default ChatBot;
