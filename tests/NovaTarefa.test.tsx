import { render, screen, fireEvent } from "@testing-library/react";
import NovaTarefa from "@/components/NovaTarefa";

describe("Componente NovaTarefa", () => {
  it("deve renderizar input e botão", () => {
    render(<NovaTarefa />);
    expect(screen.getByPlaceholderText("Digite uma nova tarefa")).toBeInTheDocument();
    expect(screen.getByText("Adicionar")).toBeInTheDocument();
  });

  it("não deve adicionar tarefa vazia", () => {
    render(<NovaTarefa />);
    fireEvent.click(screen.getByText("Adicionar"));
    expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
  });

  it("deve adicionar nova tarefa", () => {
    render(<NovaTarefa />);
    const input = screen.getByPlaceholderText("Digite uma nova tarefa");
    fireEvent.change(input, { target: { value: "Estudar React" } });
    fireEvent.click(screen.getByText("Adicionar"));
    expect(screen.getByText("Estudar React")).toBeInTheDocument();
  });
});
