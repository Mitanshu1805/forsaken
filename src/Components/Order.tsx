import React, { useState, useEffect } from "react";

const Order = () => {
  const [index, setIndex] = useState<number | string>("");
  const [direction, setDirection] = useState<"long" | "short" | "">("");
  const [tp, setTp] = useState<number | null>(null);
  const [sl, setSl] = useState<number | null>(null);
  const [storedPrefs, setStoredPrefs] = useState<{ tp: number; sl: number }>({
    tp: 0,
    sl: 0,
  });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("userPreferences") || "{}");
    if (saved.tp && saved.sl) setStoredPrefs(saved);
  }, []);

  const calculate = () => {
    const numIndex = Number(index);
    if (!numIndex || !direction) return;

    if (direction === "long") {
      const tpResult = numIndex + Number(storedPrefs?.tp);
      const slResult = numIndex - Number(storedPrefs?.sl);
      setTp(tpResult);
      setSl(slResult);
    } else {
      const tpResult = numIndex - Number(storedPrefs?.tp);
      const slResult = numIndex + Number(storedPrefs?.sl);
      setTp(tpResult);
      setSl(slResult);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-100 flex items-center justify-center px-4">
      <div className="relative bg-white rounded-2xl shadow-lg w-full max-w-md p-8">
        {/* Header with toggle */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">Order Panel</h2>

          {/* Direction Toggle */}
          <div
            className={`relative w-24 h-9 rounded-full cursor-pointer flex items-center transition-all duration-300 ${
              direction === "long"
                ? "bg-green-500 justify-end"
                : direction === "short"
                ? "bg-red-500 justify-start"
                : "bg-gray-300 justify-center"
            }`}
            onClick={() =>
              setDirection((prev) =>
                prev === "long" ? "short" : prev === "short" ? "long" : "long"
              )
            }
          >
            {/* Sliding circle */}
            <div
              className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-all duration-300 ${
                direction === "long"
                  ? "translate-x-1"
                  : direction === "short"
                  ? "-translate-x-1"
                  : ""
              }`}
            />

            {/* Single text */}
            <span className="absolute inset-0 flex items-center justify-center text-white text-sm font-semibold">
              {direction ? direction.toUpperCase() : "SELECT"}
            </span>
          </div>
        </div>

        {/* Input Section */}
        <div className="space-y-5">
          <div className="flex flex-col">
            <label className="text-gray-700 font-medium mb-2">
              Index Value
            </label>
            <input
              type="number"
              value={index ?? ""}
              onChange={(e) =>
                setIndex(e.target.value === "" ? "" : Number(e.target.value))
              }
              placeholder="Enter current index"
              className="border border-gray-300 rounded-lg p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          <button
            onClick={calculate}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium text-lg hover:bg-blue-700 transition-all shadow-sm hover:shadow-md"
          >
            Calculate
          </button>
        </div>

        {/* Result Display */}
        {tp !== null && sl !== null && (
          <div className="mt-6 border-t pt-4">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Calculation Result
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
                <p className="text-sm text-gray-600">Take Profit (TP)</p>
                <p className="text-lg font-semibold text-green-700">{tp}</p>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-center">
                <p className="text-sm text-gray-600">Stop Loss (SL)</p>
                <p className="text-lg font-semibold text-red-700">{sl}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Order;
