import { render, screen } from "@testing-library/react";
import { EmptyState } from "../empty-state";

describe("EmptyState", () => {
  it("should show message for no products available when no filters", () => {
    render(<EmptyState />);
    expect(screen.getByText("Nenhum produto encontrado")).toBeInTheDocument();
    expect(
      screen.getByText("Ainda não há produtos disponíveis.")
    ).toBeInTheDocument();
  });

  it("should show filter-related message when filters are active", () => {
    render(<EmptyState hasFilters />);
    expect(
      screen.getByText("Tente remover os filtros aplicados.")
    ).toBeInTheDocument();
  });

  it("should show 'Limpar filtros' button when filters are active", () => {
    render(<EmptyState hasFilters />);
    expect(
      screen.getByRole("link", { name: "Limpar filtros" })
    ).toBeInTheDocument();
  });

  it("should link to /products when clearing filters", () => {
    render(<EmptyState hasFilters />);
    const link = screen.getByRole("link", { name: "Limpar filtros" });
    expect(link).toHaveAttribute("href", "/products");
  });

  it("should not show 'Limpar filtros' button when no filters", () => {
    render(<EmptyState />);
    expect(screen.queryByRole("link", { name: "Limpar filtros" })).toBeNull();
  });
});
