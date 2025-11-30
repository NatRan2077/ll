import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import DataGridInput from './DataGridInput';
import { calcCompleteTimes, parseNodeTimes } from './simulationLogic';

const Lab1 = () => {
  const [scripts, setScripts] = useState([{ chance: 100, path: '0,1' }]);
  const [nodeTimes, setNodeTimes] = useState([{ time: '10,20' }, { time: '5' }]);
  const [sampleSize, setSampleSize] = useState(100);
  const [errorChance, setErrorChance] = useState(0);
  const [results, setResults] = useState(null);
  const [histogramData, setHistogramData] = useState([]);

  const handleCalculate = () => {
    const parsedScripts = scripts.map(s => 
      s.path.split(',').map(x => parseInt(x.trim())).filter(n => !isNaN(n))
    );
    const parsedChances = scripts.map(s => s.chance);
    
    if (parsedChances.reduce((a, b) => a + b, 0) !== 100) {
      alert("Сумма вероятностей должна быть 100%");
      return;
    }

    const parsedNodes = parseNodeTimes(nodeTimes.map(n => n.time));

    const { resTimes, timeOfScripts } = calcCompleteTimes(
      parsedScripts, parsedChances, parsedNodes, errorChance, sampleSize
    );

    const min = Math.min(...resTimes);
    const max = Math.max(...resTimes);
    const k = Math.ceil(1 + Math.log2(resTimes.length)); 
    const range = max - min || 1;
    const binWidth = range / k;
    
    const bins = Array(k).fill(0);
    const binLabels = [];

    for(let i=0; i<k; i++) {
        const left = min + i * binWidth;
        const right = min + (i + 1) * binWidth;
        binLabels.push(`[${left.toFixed(1)}, ${right.toFixed(1)})`);
    }

    resTimes.forEach(val => {
        let binIndex = Math.floor((val - min) / binWidth);
        if (binIndex >= k) binIndex = k - 1;
        bins[binIndex]++;
    });

    const chartData = bins.map((count, i) => ({
        name: binLabels[i],
        count: count
    }));

    setHistogramData(chartData);
    setResults(timeOfScripts);
  };

  return (
    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <DataGridInput title="Сценарии" data={scripts} onChange={setScripts} type="scripts" />
        <DataGridInput title="Времена узлов" data={nodeTimes} onChange={setNodeTimes} type="nodes" />
        
        <div className="bg-gray-100 p-4 rounded shadow">
            <div className="mb-2">
                <label className="block font-bold">Объем выборки</label>
                <input 
                    type="number" 
                    value={sampleSize} 
                    onChange={e => setSampleSize(parseInt(e.target.value))}
                    className="border p-2 rounded w-full"
                />
            </div>
            <div className="mb-4">
                <label className="block font-bold">Вероятность ошибки (%)</label>
                <input 
                    type="number" 
                    value={errorChance} 
                    onChange={e => setErrorChance(parseInt(e.target.value))}
                    className="border p-2 rounded w-full"
                />
            </div>
            <button 
                onClick={handleCalculate}
                className="bg-green-600 text-white font-bold py-2 px-4 rounded w-full hover:bg-green-700"
            >
                Рассчитать
            </button>
        </div>
      </div>

      <div>
        {results && (
            <div className="space-y-6">
                <div className="bg-white p-4 shadow rounded h-80">
                    <h3 className="font-bold mb-4">Гистограмма распределения времени</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={histogramData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" angle={-45} textAnchor="end" height={70} interval={0} fontSize={10}/>
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="count" fill="#8884d8" name="Частота" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-white p-4 shadow rounded">
                    <h3 className="font-bold mb-2">Статистика по сценариям</h3>
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-gray-200">
                                <th className="border p-2">№ Сценария</th>
                                <th className="border p-2">Среднее время</th>
                                <th className="border p-2">Выборов</th>
                            </tr>
                        </thead>
                        <tbody>
                            {results.map((r, i) => (
                                <tr key={i}>
                                    <td className="border p-2 text-center">{i + 1}</td>
                                    <td className="border p-2 text-center">{r.getAvg().toFixed(2)}</td>
                                    <td className="border p-2 text-center">{r.countSelect}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default Lab1;