import React, { useState } from 'react';
import DataGridInput from './DataGridInput';
import { simulateQueueingSystem, parseNodeTimes } from './simulationLogic';

const Lab2 = () => {
  const [scripts, setScripts] = useState([{ chance: 100, path: '0' }]);
  const [nodeTimes, setNodeTimes] = useState([{ time: '10' }]);
  const [errorChance, setErrorChance] = useState(0);

  const [scriptsRepair, setScriptsRepair] = useState([{ chance: 100, path: '0' }]);
  const [nodeTimesRepair, setNodeTimesRepair] = useState([{ time: '20' }]);
  const [errorChanceRepair, setErrorChanceRepair] = useState(0);

  const [lambda1, setLambda1] = useState(0.5); 
  const [lambda2, setLambda2] = useState(0.01); 
  const [p1, setP1] = useState(10); 
  const [p2, setP2] = useState(20); 
  const [nCycles, setNCycles] = useState(1000);

  const [result, setResult] = useState(null);

  const handleCalculate = () => {
     const parsedScripts = scripts.map(s => s.path.split(',').map(x => parseInt(x) || 0));
     const parsedChances = scripts.map(s => s.chance);
     const parsedNodes = parseNodeTimes(nodeTimes.map(n => n.time));

     const parsedScriptsRep = scriptsRepair.map(s => s.path.split(',').map(x => parseInt(x) || 0));
     const parsedChancesRep = scriptsRepair.map(s => s.chance);
     const parsedNodesRep = parseNodeTimes(nodeTimesRepair.map(n => n.time));

     if (parsedChances.reduce((a,b)=>a+b,0) !== 100 || parsedChancesRep.reduce((a,b)=>a+b,0) !== 100) {
         alert("Сумма вероятностей должна быть 100% для обеих таблиц");
         return;
     }

     const loss = simulateQueueingSystem(
         parsedScripts, parsedChances, parsedNodes, errorChance,
         parsedScriptsRep, parsedChancesRep, parsedNodesRep, errorChanceRepair,
         lambda1, lambda2, p1, p2, nCycles
     );

     setResult(loss);
  };

  return (
    <div className="p-4 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
            <h2 className="text-xl font-bold mb-2 text-blue-600">Штатный режим</h2>
            <DataGridInput title="Сценарии" data={scripts} onChange={setScripts} type="scripts" />
            <DataGridInput title="Времена узлов" data={nodeTimes} onChange={setNodeTimes} type="nodes" />
            <div className="mb-4">
                <label>Вероятность ошибки (%): </label>
                <input type="number" className="border p-1 w-20" value={errorChance} onChange={e=>setErrorChance(Number(e.target.value))} />
            </div>
        </div>

        <div>
            <h2 className="text-xl font-bold mb-2 text-red-600">Режим восстановления</h2>
            <DataGridInput title="Сценарии (Ремонт)" data={scriptsRepair} onChange={setScriptsRepair} type="scripts" />
            <DataGridInput title="Времена узлов (Ремонт)" data={nodeTimesRepair} onChange={setNodeTimesRepair} type="nodes" />
            <div className="mb-4">
                <label>Вероятность ошибки (%): </label>
                <input type="number" className="border p-1 w-20" value={errorChanceRepair} onChange={e=>setErrorChanceRepair(Number(e.target.value))} />
            </div>
        </div>

        <div className="lg:col-span-2 bg-gray-100 p-4 rounded shadow grid grid-cols-2 md:grid-cols-5 gap-4 items-end">
            <div>
                <label className="block font-bold">λ1 (Интенс. потока)</label>
                <input type="number" step="0.01" className="border p-2 w-full" value={lambda1} onChange={e=>setLambda1(Number(e.target.value))} />
            </div>
            <div>
                <label className="block font-bold">λ2 (Интенс. отказов)</label>
                <input type="number" step="0.001" className="border p-2 w-full" value={lambda2} onChange={e=>setLambda2(Number(e.target.value))} />
            </div>
            <div>
                <label className="block font-bold">P1 (Штраф простоя)</label>
                <input type="number" className="border p-2 w-full" value={p1} onChange={e=>setP1(Number(e.target.value))} />
            </div>
            <div>
                <label className="block font-bold">P2 (Штраф ремонта)</label>
                <input type="number" className="border p-2 w-full" value={p2} onChange={e=>setP2(Number(e.target.value))} />
            </div>
            <div>
                <label className="block font-bold">N (Циклов)</label>
                <input type="number" className="border p-2 w-full" value={nCycles} onChange={e=>setNCycles(Number(e.target.value))} />
            </div>
        </div>

        <div className="lg:col-span-2 flex items-center justify-between bg-blue-50 p-4 rounded border border-blue-200">
            <button 
                onClick={handleCalculate}
                className="bg-blue-600 text-white px-6 py-3 rounded font-bold hover:bg-blue-700 shadow"
            >
                Рассчитать удельные потери
            </button>
            
            {result !== null && (
                <div className="text-2xl">
                    Результат: <span className="font-bold text-blue-800">{result.toFixed(4)}</span>
                </div>
            )}
        </div>
    </div>
  );
};

export default Lab2;