// data/tarefas.ts
export type Tarefa = {
    id: number;
    titulo: string;
  };
  
  export const tarefasMock: Tarefa[] = [
    { id: 1, titulo: "Estudar Next.js" },
    { id: 2, titulo: "Praticar testes unitários" },
  ];
  
  export async function getTarefas(): Promise<Tarefa[]> {
    // Simula uma chamada de API
    return Promise.resolve(tarefasMock);
  }
  