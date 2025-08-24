import { renderHook } from "@testing-library/react";
import { useContadorDeTarefas } from "@/hooks/useContadorDeTarefas";

describe("Hook useContadorDeTarefas", () => {
  it("deve retornar quantidade correta de tarefas", () => {
    const { result, rerender } = renderHook(({ tarefas }) =>
      useContadorDeTarefas(tarefas),
      { initialProps: { tarefas: ["Tarefa 1"] } }
    );

    expect(result.current).toBe(1);

    rerender({ tarefas: ["Tarefa 1", "Tarefa 2"] });
    expect(result.current).toBe(2);
  });
});
