import { useState } from 'react'
import {ChatInput} from './components/ChatInput'
import ChatMessages from './components/ChatMessages'


import './App.css'

function App() {
  const [chatMessages, setChatMessages] = useState([
    {
      //const [ChatMessages, setChatMessages] = array;
      //const ChatMessages = array[0];
      //const setChatMessages = array[1];
      message: "Hello ChatBot !",
      sender: "user",
      id: "id1",
    },
    {
      message: "Hello! How can I help you?",
      sender: "robot",
      id: "id2",
    },
    {
      message: "can you get me Todays date",
      sender: "user",
      id: "id3",
    },
    {
      message: "Today is July 18",
      sender: "robot",
      id: "id4",
    },
  ]);

  return (
    <div className="app-container">

      <ChatMessages
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />

      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App
