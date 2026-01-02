"use client";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [firstColor, setFirstColor] = useState("#3b82f6");
  const [secondColor, setSecondColor] = useState("#8b5cf6");
  const [direction, setDirection] = useState("to right");
  const [cssCode, setCssCode] = useState("");
  const [gradientType, setGradientType] = useState("linear");
  const [radialShape, setRadialShape] = useState("circle");
  const [radialPosition, setRadialPosition] = useState("center");

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    let gradientCss = "";
    if (gradientType == "linear") {
      gradientCss = `background: linear-gradient(${direction}, ${firstColor}, ${secondColor});`;
    } else {
      gradientCss = `background: radial-gradient(${radialShape} at ${radialPosition}, ${firstColor}, ${secondColor});`;
    }
    setCssCode(gradientCss);
  };

  const handleCopyCSS = (e: React.FormEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(cssCode);
    alert("¡Código CSS copiado!");
  };

  return (
    <div className="shadow p-4 shadow-xl mx-auto bg-gray-300/20 w-full md:w-[70%] min-h-40 rounded flex flex-col gap-4 items-center">
      <h2 className="text-white p-2">Gradient Generator</h2>
      <section
        style={{
          background:
            gradientType === "linear"
              ? `linear-gradient(${direction}, ${firstColor}, ${secondColor})`
              : gradientType === "radial"
              ? `radial-gradient(${radialShape} at ${radialPosition}, ${firstColor}, ${secondColor})`
              : `radial-gradient(${radialShape} ${radialSize} at ${radialPosition}, ${firstColor}, ${secondColor})`,
        }}
        className="w-[90%] border border-gray-400 h-40"
      ></section>
      <div className="flex flex-wrap gap-2">
        {[
          { value: "linear", label: "Lineal" },
          { value: "radial", label: "Radial" },
        ].map((type) => (
          <label key={type.value} className="flex items-center">
            <input
              type="radio"
              value={type.value}
              checked={gradientType === type.value}
              onChange={(e) => setGradientType(e.target.value)}
              className="mr-2"
            />
            <span className="text-white flex items-center gap-2">
              {type.label}
            </span>
          </label>
        ))}
      </div>
      <form className="w-full p-4  text-white flex flex-col items-center justify-around">
        <div className="flex w-full justify-around items-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {gradientType === "linear" && (
              <div>
                <label className="block text-white mb-2">Dirección:</label>
                <select
                  value={direction}
                  onChange={(e) => setDirection(e.target.value)}
                  className="w-full p-3 rounded-lg bg-gray-100 text-gray-900"
                >
                  <optgroup label="Direcciones simples">
                    <option value="to right">Izquierda → Derecha</option>
                    <option value="to left">Derecha → Izquierda</option>
                    <option value="to top">Abajo → Arriba</option>
                    <option value="to bottom">Arriba → Abajo</option>
                  </optgroup>
                  <optgroup label="Ángulos">
                    <option value="0deg">0° (a la derecha)</option>
                    <option value="45deg">45°</option>
                    <option value="90deg">90° (hacia arriba)</option>
                    <option value="135deg">135°</option>
                    <option value="180deg">180° (a la izquierda)</option>
                    <option value="225deg">225°</option>
                    <option value="270deg">270° (hacia abajo)</option>
                    <option value="315deg">315°</option>
                  </optgroup>
                  <optgroup label="Diagonales">
                    <option value="to top right">
                      Inferior izq. → Superior der.
                    </option>
                    <option value="to top left">
                      Inferior der. → Superior izq.
                    </option>
                    <option value="to bottom right">
                      Superior izq. → Inferior der.
                    </option>
                    <option value="to bottom left">
                      Superior der. → Inferior izq.
                    </option>
                  </optgroup>
                </select>
              </div>
            )}

            {gradientType.includes("radial") && (
              <div className="space-y-4">
                <div>
                  <label className="block text-white mb-2">Forma:</label>
                  <select
                    value={radialShape}
                    onChange={(e) => setRadialShape(e.target.value)}
                    className="w-full p-3 rounded-lg bg-gray-100 text-gray-900"
                  >
                    <option value="circle">Círculo</option>
                    <option value="ellipse">Elipse</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white mb-2">Posición:</label>
                  <select
                    value={radialPosition}
                    onChange={(e) => setRadialPosition(e.target.value)}
                    className="w-full p-3 rounded-lg bg-gray-100 text-gray-900"
                  >
                    <option value="center">Centro</option>
                    <option value="top">Arriba</option>
                    <option value="bottom">Abajo</option>
                    <option value="left">Izquierda</option>
                    <option value="right">Derecha</option>
                    <option value="top left">Esquina superior izquierda</option>
                    <option value="top right">Esquina superior derecha</option>
                    <option value="bottom left">
                      Esquina inferior izquierda
                    </option>
                    <option value="bottom right">
                      Esquina inferior derecha
                    </option>
                  </select>
                </div>
              </div>
            )}

            <section>
              <h4>Colors</h4>
              <div>
                <input
                  type="color"
                  value={firstColor}
                  onChange={(e) => setFirstColor(e.target.value)}
                />
                <input
                  type="color"
                  value={secondColor}
                  onChange={(e) => setSecondColor(e.target.value)}
                />
              </div>
            </section>
          </div>
        </div>

        <button
          type="submit"
          onClick={handleGenerate}
          className="mt-10 hover:ring-1 border rounded p-2 border-white w-[90%]"
        >
          Generate Gradient
        </button>

        {cssCode && (
          <div className="mt-6 w-full p-4 bg-gray-800 rounded-lg border border-gray-700">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-white font-medium">Generated CSS Code:</h3>
              <button
                onClick={handleCopyCSS}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded text-sm"
              >
                Copy CSS
              </button>
            </div>

            <div className="p-4 bg-gray-900 rounded border border-gray-600">
              <code className="text-green-400 font-mono text-sm">
                {cssCode}
              </code>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
