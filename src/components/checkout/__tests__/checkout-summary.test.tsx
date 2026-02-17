import { render, screen } from "@testing-library/react";
import { CheckoutSummary } from "../checkout-summary";
import { createProduct } from "@/test/factories/product-factory";

describe("CheckoutSummary", () => {
  it("should render product title", () => {
    const product = createProduct({ title: "Custom Warper NPC" });
    render(<CheckoutSummary product={product} />);
    expect(screen.getByText("Custom Warper NPC")).toBeInTheDocument();
  });

  it("should render formatted price", () => {
    const product = createProduct({ price: 4990 });
    render(<CheckoutSummary product={product} />);
    expect(screen.getByText("R$ 49,90")).toBeInTheDocument();
  });

  it("should render emulator badge", () => {
    const product = createProduct({ emulator: "rathena" });
    render(<CheckoutSummary product={product} />);
    expect(screen.getByText("rAthena")).toBeInTheDocument();
  });

  it("should render category badge", () => {
    const product = createProduct({ category: "plugin_cpp" });
    render(<CheckoutSummary product={product} />);
    expect(screen.getByText("Plugin C++")).toBeInTheDocument();
  });

  it("should render heading 'Resumo do Pedido'", () => {
    const product = createProduct();
    render(<CheckoutSummary product={product} />);
    expect(screen.getByText("Resumo do Pedido")).toBeInTheDocument();
  });

  it("should show fallback when no images", () => {
    const product = createProduct({ images: [] });
    render(<CheckoutSummary product={product} />);
    expect(screen.getByText("Sem imagem")).toBeInTheDocument();
  });
});
