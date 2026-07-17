import { useEffect, useState } from "react";

function useWebSocket(url) {

  const [connected, setConnected] = useState(false);

  useEffect(() => {

    if (!url) return;

    // Replace with real WebSocket connection later
    setConnected(true);

    return () => {
      setConnected(false);
    };

  }, [url]);

  return connected;
}

export default useWebSocket;