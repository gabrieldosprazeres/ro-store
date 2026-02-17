import { render, screen } from "@testing-library/react";
import { PixPayment } from "../pix-payment";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Mock next/navigation for PaymentStatus
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

// Mock payment status to avoid real queries
vi.mock("@/hooks/use-payment-status", () => ({
  usePaymentStatus: () => ({ data: { status: "pending" } }),
}));

// Mock clipboard
beforeAll(() => {
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText: vi.fn().mockResolvedValue(undefined) },
    writable: true,
    configurable: true,
  });
});

function renderWithQuery(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>
  );
}

const defaultProps = {
  orderId: "order-123",
  qrCode: "iVBORw0KGgo=",
  payload: "00020126580014br.gov.bcb.pix0136test-key",
  expirationDate: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
  amount: 4990,
};

describe("PixPayment", () => {
  it("should render QR Code heading", () => {
    renderWithQuery(<PixPayment {...defaultProps} />);
    expect(screen.getByText("Escaneie o QR Code")).toBeInTheDocument();
  });

  it("should render QR Code image", () => {
    renderWithQuery(<PixPayment {...defaultProps} />);
    const img = screen.getByAltText("QR Code Pix");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute(
      "src",
      `data:image/png;base64,${defaultProps.qrCode}`
    );
  });

  it("should render pix payload code", () => {
    renderWithQuery(<PixPayment {...defaultProps} />);
    expect(screen.getByText(defaultProps.payload)).toBeInTheDocument();
  });

  it("should render formatted amount", () => {
    renderWithQuery(<PixPayment {...defaultProps} />);
    expect(screen.getByText("R$ 49,90")).toBeInTheDocument();
  });

  it("should render countdown timer", () => {
    renderWithQuery(<PixPayment {...defaultProps} />);
    expect(screen.getByText(/Expira em/)).toBeInTheDocument();
  });

  it("should render copy button for payload", () => {
    renderWithQuery(<PixPayment {...defaultProps} />);
    expect(screen.getByText("Pix Copia e Cola:")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Copiar" })).toBeInTheDocument();
  });

  it("should show expired message when time is up", () => {
    const expiredProps = {
      ...defaultProps,
      expirationDate: new Date(Date.now() - 1000).toISOString(),
    };
    renderWithQuery(<PixPayment {...expiredProps} />);
    expect(
      screen.getByText(/O tempo para pagamento expirou/)
    ).toBeInTheDocument();
  });
});
