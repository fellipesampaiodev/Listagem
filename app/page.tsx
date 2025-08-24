// app/page.tsx
import { getTarefas } from "@/data/tarefas";
import NovaTarefa from "@/components/NovaTarefa";

export default async function Page() {
  const tarefas = await getTarefas();

  return (
    <main className="p-4">
      <h1 className="text-xl font-bold">Lista de Tarefas</h1>
      <ul className="list-disc pl-6">
        {tarefas.map((t) => (
          <li key={t.id}>{t.titulo}</li>
        ))}
      </ul>

      <NovaTarefa />
    </main>
  );
}
