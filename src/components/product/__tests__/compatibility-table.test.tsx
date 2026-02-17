import { render, screen } from "@testing-library/react";
import { CompatibilityTable } from "../compatibility-table";
import { createProduct } from "@/test/factories/product-factory";

describe("CompatibilityTable", () => {
  it("should render emulator label", () => {
    const product = createProduct({ emulator: "rathena" });
    render(<CompatibilityTable product={product} />);
    expect(screen.getByText("rAthena")).toBeInTheDocument();
  });

  it("should render Hercules emulator label", () => {
    const product = createProduct({ emulator: "hercules" });
    render(<CompatibilityTable product={product} />);
    expect(screen.getByText("Hercules")).toBeInTheDocument();
  });

  it("should render both emulators label", () => {
    const product = createProduct({ emulator: "both" });
    render(<CompatibilityTable product={product} />);
    expect(screen.getByText("rAthena & Hercules")).toBeInTheDocument();
  });

  it("should render install type when available", () => {
    const product = createProduct({
      compatibility: { install_type: "Plugin C++ (.dll/.so)" },
    });
    render(<CompatibilityTable product={product} />);
    expect(screen.getByText("Plugin C++ (.dll/.so)")).toBeInTheDocument();
    expect(screen.getByText(/Tipo de Instalação/)).toBeInTheDocument();
  });

  it("should render hexed date when available", () => {
    const product = createProduct({
      compatibility: { hexed_date: "2021-11-03" },
    });
    render(<CompatibilityTable product={product} />);
    expect(screen.getByText("2021-11-03")).toBeInTheDocument();
    expect(screen.getByText(/Hexed Date/)).toBeInTheDocument();
  });

  it("should render requirements when available", () => {
    const product = createProduct({
      compatibility: { requirements: "GCC 9+" },
    });
    render(<CompatibilityTable product={product} />);
    expect(screen.getByText("GCC 9+")).toBeInTheDocument();
    expect(screen.getByText(/Requisitos/)).toBeInTheDocument();
  });

  it("should render client version when available", () => {
    const product = createProduct({
      compatibility: { client_version: "2021-11-03+" },
    });
    render(<CompatibilityTable product={product} />);
    expect(screen.getByText("2021-11-03+")).toBeInTheDocument();
    expect(screen.getByText(/Versão do Client/)).toBeInTheDocument();
  });

  it("should not render rows for missing compatibility fields", () => {
    const product = createProduct({ compatibility: {} });
    render(<CompatibilityTable product={product} />);
    expect(screen.queryByText(/Tipo de Instalação/)).toBeNull();
    expect(screen.queryByText(/Hexed Date/)).toBeNull();
    expect(screen.queryByText(/Requisitos/)).toBeNull();
    expect(screen.queryByText(/Versão do Client/)).toBeNull();
  });

  it("should always render the heading", () => {
    const product = createProduct();
    render(<CompatibilityTable product={product} />);
    expect(screen.getByText("Compatibilidade")).toBeInTheDocument();
  });
});
