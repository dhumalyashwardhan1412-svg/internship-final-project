import "./VoiceAssistant.css";
import { useState } from "react";
import {
  FaMicrophone,
  FaMicrophoneSlash,
  FaVolumeUp,
} from "react-icons/fa";

function VoiceAssistant() {
  const [listening, setListening] = useState(false);

  const toggleListening = () => {
    setListening(!listening);
  };

  return (
    <div className="voice-assistant">

      <div className="voice-header">
        <FaVolumeUp />
        <h2>Voice Assistant</h2>
      </div>

      <div className="voice-body">

        <button
          className={`mic-button ${
            listening ? "active" : ""
          }`}
          onClick={toggleListening}
        >
          {listening ? (
            <FaMicrophone />
          ) : (
            <FaMicrophoneSlash />
          )}
        </button>

        <h3>
          {listening
            ? "Listening..."
            : "Voice Assistant Ready"}
        </h3>

        <p>
          {listening
            ? "Speak your mission command."
            : "Click the microphone to start."}
        </p>

        {listening && (
          <div className="wave-container">

            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>

          </div>
        )}

      </div>

    </div>
  );
}

export default VoiceAssistant;