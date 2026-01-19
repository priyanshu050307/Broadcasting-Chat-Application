from flask import Flask, request, jsonify
from threading import Thread

app = Flask(__name__)

# This will store messages in a list (could be a database in a real app)
messages = []

@app.route('/send', methods=['POST'])
def send_message():
    # Retrieve message and sender information from the client
    message = request.json.get('message')
    sender = request.json.get('sender')
    if message and sender:
        # Append message and sender to the messages list
        messages.append({"sender": sender, "message": message})
        return jsonify({"status": "Message received"}), 200
    return jsonify({"error": "Invalid message data"}), 400

@app.route('/receive', methods=['GET'])
def receive_messages():
    return jsonify(messages)

# Function to run the Flask app in a separate thread to allow non-blocking behavior
def run_server():
    app.run(host='127.0.0.1', port=4040)  # Bind to localhost for testing

# Start the Flask server in a new thread
server_thread = Thread(target=run_server)
server_thread.start()
