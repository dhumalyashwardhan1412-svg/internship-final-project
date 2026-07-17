let socket = null;

export const connectSocket = () => {
  socket = new WebSocket("ws://localhost:8000/ws");

  socket.onopen = () => {
    console.log("WebSocket Connected");
  };

  socket.onclose = () => {
    console.log("WebSocket Closed");
  };

  socket.onerror = (error) => {
    console.error(error);
  };

  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.close();
  }
};

export default socket;