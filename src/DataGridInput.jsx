import React from 'react';

const DataGridInput = ({ title, data, onChange, type }) => {
  const handleAddRow = () => {
    if (type === 'scripts') {
      onChange([...data, { chance: 0, path: '' }]);
    } else {
      onChange([...data, { time: '' }]);
    }
  };

  const handleRemoveRow = (index) => {
    const newData = data.filter((_, i) => i !== index);
    onChange(newData);
  };

  const handleChange = (index, field, value) => {
    const newData = [...data];
    newData[index][field] = value;
    onChange(newData);
  };

  return (
    <div className="border p-4 rounded mb-4 shadow-sm bg-white">
      <h3 className="font-bold mb-2">{title}</h3>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr>
            <th className="border p-2">#</th>
            {type === 'scripts' ? (
              <>
                <th className="border p-2">Вероятность (%)</th>
                <th className="border p-2">Путь (узлы через запятую)</th>
              </>
            ) : (
              <th className="border p-2">Время узла (число или "10,20")</th>
            )}
            <th className="border p-2">Действие</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index}>
              <td className="border p-2 text-center">{index}</td>
              {type === 'scripts' ? (
                <>
                  <td className="border p-2">
                    <input
                      type="number"
                      className="w-full p-1 border rounded"
                      value={row.chance}
                      onChange={(e) => handleChange(index, 'chance', parseInt(e.target.value) || 0)}
                    />
                  </td>
                  <td className="border p-2">
                    <input
                      type="text"
                      className="w-full p-1 border rounded"
                      value={row.path}
                      onChange={(e) => handleChange(index, 'path', e.target.value)}
                    />
                  </td>
                </>
              ) : (
                <td className="border p-2">
                  <input
                    type="text"
                    className="w-full p-1 border rounded"
                    value={row.time}
                    onChange={(e) => handleChange(index, 'time', e.target.value)}
                  />
                </td>
              )}
              <td className="border p-2 text-center">
                <button
                  onClick={() => handleRemoveRow(index)}
                  className="text-red-500 hover:text-red-700 font-bold"
                >
                  X
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button
        onClick={handleAddRow}
        className="mt-2 bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
      >
        + Добавить строку
      </button>
    </div>
  );
};

export default DataGridInput;