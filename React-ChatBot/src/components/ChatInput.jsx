import { useState } from 'react'
import {Chatbot} from 'supersimpledev';
import './ChatInput.css';

export function ChatInput({ chatMessages, setChatMessages }) {
    const [inputText, setInputText] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    function saveInputtext(event) {
        setInputText(event.target.value);
    }

    async function sendMessage() {
        if (isLoading || inputText === "") {
            return;
        }
        // Set isLoading to true at the start, and set it to
        // false after everything is done.
        setIsLoading(true);

        // We can put this at the top of the function or
        // after the first setChatMessages(). Both work.
        setInputText("");
        const newChatMessages = [
            ...chatMessages,
            {
                message: inputText,
                sender: "user",
                id: crypto.randomUUID(),
            },
        ];
        setChatMessages([
            ...newChatMessages,
            // This creates a temporary Loading... message.
            //Because we dont save this message in newChatMessages
            // it will be remove later, when we add the response.
            {
                message: "Loading...",
                sender: "robot",
                id: crypto.randomUUID(),
            },
        ]);

        const response = await Chatbot.getResponseAsync(inputText);
        setChatMessages([
            ...newChatMessages,
            {
                message: response,
                sender: "robot",
                id: crypto.randomUUID(),
            },
        ]);

        // Set isLoading to false after everything is done.
        setIsLoading(false);
    }

    function handleKeyDown(event) {
        if (event.key === "Enter") {
            sendMessage();
        } else if (event.key === "Escape") {
            setInputText("");
        }
    }

    return (
        <div className="chat-input-container">
            <input
                className="Chat-input"
                placeholder="Send a message to Chatbot "
                size="30"
                onChange={saveInputtext}
                onKeyDown={handleKeyDown}
                value={inputText}
            />
            <button onClick={sendMessage} className="send-button">
                Send
            </button>
        </div>
    );
}