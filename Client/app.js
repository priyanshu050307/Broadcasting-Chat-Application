const SERVER_URL = "https://6a14-112-196-62-7.ngrok-free.app";  // Replace with your server URL

// Emojis list
const emojiList = ['😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😎', '😍', '🥺', '😢', '😭', '😳', '😡', '😱', '🥳', '😜', '🤩', '😋', '🤔', '😏', '😒', '😬', '😛'];

let senderName = prompt("Enter your name:");

// If no name is entered, show an error and stop the app
if (!senderName) {
    alert("Name is required to use the chat.");
    throw new Error("Name is required");
}

// Reference to the chat display area and input elements
const chatDisplay = document.getElementById("chat-display");
const msgEntry = document.getElementById("msg-entry");
const sendButton = document.getElementById("send-button");
const emojiButton = document.getElementById("emoji-button");
const emojiPopup = document.getElementById("emoji-popup");
const emojiContainer = emojiPopup.querySelector(".emoji-container");

// Display emojis in the popup
emojiList.forEach(emoji => {
    const emojiButton = document.createElement("button");
    emojiButton.textContent = emoji;
    emojiButton.classList.add("emoji-btn");
    emojiButton.onclick = () => insertEmoji(emoji);
    emojiContainer.appendChild(emojiButton);
});

// Show or hide emoji popup
emojiButton.addEventListener("click", () => {
    emojiPopup.style.display = emojiPopup.style.display === "none" ? "block" : "none";
});

// Insert emoji into message input box
function insertEmoji(emoji) {
    msgEntry.value += emoji;
    emojiPopup.style.display = "none";
}

// Send message
function sendMessage() {
    const message = msgEntry.value;
    if (message) {
        displayMessage(senderName, message, 'sent');
        msgEntry.value = "";  // Clear input field
        sendToServer(message); // Send message to server
    }
}

// Display message in chat window
function displayMessage(sender, message, type) {
    const messageElement = document.createElement("div");
    messageElement.classList.add(type);
    messageElement.textContent = `${sender}: ${message}`;
    chatDisplay.appendChild(messageElement);
    chatDisplay.scrollTop = chatDisplay.scrollHeight;  // Scroll to bottom
}

// Send message to the server
function sendToServer(message) {
    fetch(`${SERVER_URL}/send`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            message: message,
            sender: senderName
        }),
    });
}

// Fetch new messages from the server
function receiveMessages() {
    setInterval(() => {
        fetch(`${SERVER_URL}/receive`)
            .then(response => response.json())
            .then(messages => {
                messages.forEach(msg => {
                    displayMessage(msg.sender, msg.message, msg.sender === senderName ? 'sent' : 'received');
                });
            })
            .catch(err => console.error('Error fetching messages:', err));
    }, 2000);  // Poll every 2 seconds
}

// Event listeners
sendButton.addEventListener("click", sendMessage);
msgEntry.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        sendMessage();
    }
});

// Start receiving messages
receiveMessages();
