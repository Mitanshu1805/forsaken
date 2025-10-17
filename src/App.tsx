import { useState } from "react";
import "./App.css";
import Preference from "./Components/Preference";
import Order from "./Components/Order";
// import Preference from "./Components/preference";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center p-10 space-x-6">
      {/* Left: Preference */}
      <div className="w-1/2 bg-white rounded-xl shadow-md p-6">
        <Preference />
      </div>

      {/* Right: Order */}
      <div className="w-1/2 bg-white rounded-xl shadow-md p-6">
        <Order />
      </div>
    </div>
  );
}

export default App;
