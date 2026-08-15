import React from "react";
import DigitalClock from "./DigitalClock";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      
      <div className="w-full max-w-md">
        <DigitalClock />
      </div>

    </div>
  );
}

export default App;