import { render, screen } from "@testing-library/react";
import Page from "@/app/page";

jest.mock("@/data/tarefas", () => ({
  getTarefas: jest.fn().mockResolvedValue([
    { id: 1, titulo: "Estudar Next.js" },
    { id: 2, titulo: "Praticar testes" },
  ]),
}));

describe("Página inicial", () => {
  it("deve renderizar lista de tarefas", async () => {
    render(await Page());
    expect(await screen.findByText("Estudar Next.js")).toBeInTheDocument();
    expect(await screen.findByText("Praticar testes")).toBeInTheDocument();
  });
});
