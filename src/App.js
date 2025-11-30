import React, { useState } from 'react';
import Lab1 from './Lab1';
import Lab2 from './Lab2';

function App() {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      <header className="bg-white shadow p-4 mb-6">
        <div className="container mx-auto">
          <h1 className="text-2xl font-bold text-gray-700">Моделирование систем (InterfacesLabsModel)</h1>
        </div>
      </header>

      <main className="container mx-auto px-4">
        <div className="flex border-b border-gray-300 mb-6">
          <button
            className={`py-2 px-6 font-medium focus:outline-none ${
              activeTab === 1 
                ? 'border-b-2 border-blue-500 text-blue-600' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab(1)}
          >
            Лабораторная 1 (Гистограмма)
          </button>
          <button
            className={`py-2 px-6 font-medium focus:outline-none ${
              activeTab === 2 
                ? 'border-b-2 border-blue-500 text-blue-600' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab(2)}
          >
            Лабораторная 2 (СМО с отказами)
          </button>
        </div>

        <div className="bg-white rounded shadow-lg min-h-[600px]">
          {activeTab === 1 ? <Lab1 /> : <Lab2 />}
        </div>
      </main>
    </div>
  );
}

export default App;