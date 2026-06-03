import React, { useState } from 'react';

const Calculater = () => {
  const [data, setData] = useState("");

  // Clean trigger function
  const onBtnClick = (e) => {
    // Direct button ke custom attribute se value uthayenge jo fail nahi ho sakti
    const val = e.currentTarget.getAttribute("data-val");
    let currentData = data === "Error" ? "" : data;

    if (val === "AC") {
      setData("");
      return;
    }

    if (val === "DEL") {
      setData(currentData.slice(0, -1));
      return;
    }

    if (val === "=") {
      if (!currentData) return;
      try {
        // eval ko direct parse karwa rahe hain safely
        const result = Function(`"use strict"; return (${currentData})`)();
        if (result === undefined || isNaN(result) || !isFinite(result)) {
          setData("Error");
        } else {
          setData(Number(result) % 1 !== 0 ? parseFloat(result.toFixed(4)).toString() : result.toString());
        }
      } catch (err) {
        setData("Error");
      }
      return;
    }

    // Double operators block check
    const lastChar = currentData.slice(-1);
    const ops = ["+", "-", "*", "/", "%", "."];
    if (ops.includes(val) && ops.includes(lastChar)) return;

    setData(currentData + val);
  };

  return (
    <div className="bg-slate-950 min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-[2rem] p-6 shadow-2xl">
          <h1 className="text-3xl font-bold text-slate-300 mb-6">Calculator</h1>
        {/* Screen */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 mb-6 text-right min-h-[90px] flex items-center justify-end">
          <span className="text-slate-100 text-4xl font-light tracking-tight block select-all break-all w-full">
            {data || "0"}
          </span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-4 gap-3">
          <button onClick={onBtnClick} data-val="AC" className="bg-rose-500/15 hover:bg-rose-500/20 text-rose-400 font-medium py-4 rounded-xl text-lg transition active:scale-95 cursor-pointer">AC</button>
          <button onClick={onBtnClick} data-val="/" className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-4 rounded-xl text-xl transition active:scale-95 cursor-pointer">/</button>
          <button onClick={onBtnClick} data-val="*" className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-4 rounded-xl text-xl transition active:scale-95 cursor-pointer">*</button>
          <button onClick={onBtnClick} data-val="DEL" className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium py-4 rounded-xl text-lg transition active:scale-95 cursor-pointer">⌫</button>

          <button onClick={onBtnClick} data-val="7" className="bg-slate-800/50 hover:bg-slate-800 text-slate-200 py-4 rounded-xl text-xl transition active:scale-95 cursor-pointer">7</button>
          <button onClick={onBtnClick} data-val="8" className="bg-slate-800/50 hover:bg-slate-800 text-slate-200 py-4 rounded-xl text-xl transition active:scale-95 cursor-pointer">8</button>
          <button onClick={onBtnClick} data-val="9" className="bg-slate-800/50 hover:bg-slate-800 text-slate-200 py-4 rounded-xl text-xl transition active:scale-95 cursor-pointer">9</button>
          <button onClick={onBtnClick} data-val="-" className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-4 rounded-xl text-xl transition active:scale-95 cursor-pointer">-</button>

          <button onClick={onBtnClick} data-val="4" className="bg-slate-800/50 hover:bg-slate-800 text-slate-200 py-4 rounded-xl text-xl transition active:scale-95 cursor-pointer">4</button>
          <button onClick={onBtnClick} data-val="5" className="bg-slate-800/50 hover:bg-slate-800 text-slate-200 py-4 rounded-xl text-xl transition active:scale-95 cursor-pointer">5</button>
          <button onClick={onBtnClick} data-val="6" className="bg-slate-800/50 hover:bg-slate-800 text-slate-200 py-4 rounded-xl text-xl transition active:scale-95 cursor-pointer">6</button>
          <button onClick={onBtnClick} data-val="+" className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-4 rounded-xl text-xl transition active:scale-95 cursor-pointer">+</button>

          <button onClick={onBtnClick} data-val="1" className="bg-slate-800/50 hover:bg-slate-800 text-slate-200 py-4 rounded-xl text-xl transition active:scale-95 cursor-pointer">1</button>
          <button onClick={onBtnClick} data-val="2" className="bg-slate-800/50 hover:bg-slate-800 text-slate-200 py-4 rounded-xl text-xl transition active:scale-95 cursor-pointer">2</button>
          <button onClick={onBtnClick} data-val="3" className="bg-slate-800/50 hover:bg-slate-800 text-slate-200 py-4 rounded-xl text-xl transition active:scale-95 cursor-pointer">3</button>
          <button onClick={onBtnClick} data-val="." className="bg-slate-800/50 hover:bg-slate-800 text-slate-200 py-4 rounded-xl text-xl transition active:scale-95 cursor-pointer">.</button>

          <button onClick={onBtnClick} data-val="%" className="bg-slate-800/50 hover:bg-slate-800 text-slate-200 py-4 rounded-xl text-xl transition active:scale-95 cursor-pointer">%</button>
          <button onClick={onBtnClick} data-val="0" className="col-span-2 bg-slate-800/50 hover:bg-slate-800 text-slate-200 py-4 rounded-xl text-xl transition active:scale-95 cursor-pointer">0</button>
          <button onClick={onBtnClick} data-val="=" className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-4 rounded-xl text-2xl transition active:scale-95 cursor-pointer">=</button>
        </div>

      </div>
    </div>
  );
};

export default Calculater;