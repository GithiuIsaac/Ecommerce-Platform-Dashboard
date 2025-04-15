import io from "socket.io-client";

export const overrideStyle = {
  display: "flex",
  margin: "0 auto",
  height: "24px",
  justifyContent: "center",
  alignItems: "center",
};

// Initialize the socket.IO client connection to the backend
// - To send messages to the server, use socket.emit()
// - To listen for messages, use socket.on()
// The socket object handles real-time bidirectional communication between the client and the server
export const socket = io("http://localhost:5000");
