"use client";

import { useState } from "react";

export default function NovaTarefa() {
  const [novaTarefa, setNovaTarefa] = useState("");
  const [tarefas, setTarefas] = useState<string[]>([]);

  const adicionarTarefa = () => {
    if (!novaTarefa.trim()) return;
    setTarefas([...tarefas, novaTarefa]);
    setNovaTarefa("");
  };

  return (
    <div className="mt-4">
      <input
        type="text"
        placeholder="Digite uma nova tarefa"
        value={novaTarefa}
        onChange={(e) => setNovaTarefa(e.target.value)}
        className="border p-2 mr-2"
      />
      <button
        onClick={adicionarTarefa}
        className="bg-blue-500 text-white px-3 py-2 rounded"
      >
        Adicionar
      </button>

      <ul className="mt-2 list-disc pl-6">
        {tarefas.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}
