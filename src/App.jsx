import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const App = () => {
  const [user, setUser] = useState(null);
  const [usernameInput, setUsernameInput] = useState('');
  const [activeChat, setActiveChat] = useState('Random Chat');
  const [messages, setMessages] = useState([
    { id: 1, text: "Hey! Are we still on for the project meeting?", sender: "Random Chat", time: "10:00 AM" }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (usernameInput.trim()) {
      setUser(usernameInput.trim());
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    const msg = {
      id: Date.now(),
      text: newMessage,
      sender: user,
      time: timeString
    };

    setMessages((prev) => [...prev, msg]);
    setNewMessage('');
    setIsTyping(true);

    setTimeout(() => {
      const reply = {
        id: Date.now() + 1,
        text: "Got it! I will check the files and get back to you.",
        sender: activeChat,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, reply]);
      setIsTyping(false);
    }, 2000);
  };

  if (!user) {
    return (
      <div className="login-screen">
        <form onSubmit={handleLogin} className="login-box">
          <h2>Welcome to ChatWeb</h2>
          <input
            type="text"
            placeholder="Enter your name to join..."
            value={usernameInput}
            onChange={(e) => setUsernameInput(e.target.value)}
          />
          <button type="submit">Start Chatting</button>
        </form>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="avatar"></div>
          <h3>{user}</h3>
        </div>
        <div className="chat-list">
          <div className="chat-list-item active">
            <div className="avatar"></div>
            <div className="chat-info">
              <h4>Random Chat</h4>
              <p>Typing...</p>
            </div>
          </div>
          <div className="chat-list-item">
            <div className="avatar"></div>
            <div className="chat-info">
              <h4>Study Group</h4>
              <p>See you tomorrow!</p>
            </div>
          </div>
        </div>
      </div>

      <div className="main-chat">
        <div className="chat-header">
          <div className="avatar"></div>
          <div className="header-info">
            <h3>{activeChat}</h3>
            {isTyping && <span className="typing-status">typing...</span>}
          </div>
        </div>

        <div className="chat-body">
          {messages.map((msg) => (
            <div key={msg.id} className={`message-row ${msg.sender === user ? 'sent' : 'received'}`}>
              <div className="message-bubble">
                <span className="message-text">{msg.text}</span>
                <span className="message-time">{msg.time}</span>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="message-row received">
              <div className="message-bubble typing-indicator">
                <span>.</span><span>.</span><span>.</span>
              </div>
            </div>
          )}
          <div ref={scrollRef}></div>
        </div>

        <form className="chat-footer" onSubmit={handleSendMessage}>
          <input
            type="text"
            placeholder="Type a message"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
          />
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
};

export default App;