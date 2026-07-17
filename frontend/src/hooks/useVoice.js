import { useState } from "react";

function useVoice() {

  const [listening, setListening] = useState(false);

  const startListening = () => {
    setListening(true);
  };

  const stopListening = () => {
    setListening(false);
  };

  return {
    listening,
    startListening,
    stopListening,
  };
}

export default useVoice;