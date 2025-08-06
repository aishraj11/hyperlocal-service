import React, { useState } from 'react';

const ChatWindow = ({ messages = [], onSendMessage }) => {
  const [newMessage, setNewMessage] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      onSendMessage(newMessage.trim());
      setNewMessage('');
    }
  };

  return (
    <div className="flex flex-col bg-white shadow rounded max-w-md mx-auto h-96">
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {messages.length === 0 && (
          <p className="text-gray-500 text-center">No messages yet. Start the conversation!</p>
        )}
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`px-3 py-2 rounded ${
              msg.sender === 'user' ? 'bg-blue-100 self-end' : 'bg-gray-200 self-start'
            } max-w-xs`}
          >
            <p className="text-sm">{msg.text}</p>
          </div>
        ))}
      </div>
      <form onSubmit={handleSend} className="flex border-t border-gray-300">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 px-4 py-2 focus:outline-none"
        />
        <button
          type="submit"
          className="bg-blue-700 text-white px-4 hover:bg-blue-800 transition"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default ChatWindow;
