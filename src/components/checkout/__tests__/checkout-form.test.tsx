import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CheckoutForm } from "../checkout-form";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Mock next/navigation (used by PaymentStatus via PixPayment)
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

// Mock server action
vi.mock("@/lib/actions/checkout", () => ({
  createCheckout: vi.fn(),
}));

// Mock payment status
vi.mock("@/hooks/use-payment-status", () => ({
  usePaymentStatus: () => ({ data: { status: "pending" } }),
}));

// Mock clipboard and ResizeObserver (needed by Radix Checkbox)
beforeAll(() => {
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText: vi.fn().mockResolvedValue(undefined) },
    writable: true,
    configurable: true,
  });
  global.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

function renderWithQuery(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>
  );
}

describe("CheckoutForm", () => {
  it("should render name input", () => {
    renderWithQuery(<CheckoutForm productSlug="test" price={4990} />);
    expect(screen.getByLabelText(/Nome completo/)).toBeInTheDocument();
  });

  it("should render CPF input", () => {
    renderWithQuery(<CheckoutForm productSlug="test" price={4990} />);
    expect(screen.getByLabelText(/CPF/)).toBeInTheDocument();
  });

  it("should render terms checkbox", () => {
    renderWithQuery(<CheckoutForm productSlug="test" price={4990} />);
    expect(screen.getByRole("checkbox")).toBeInTheDocument();
    expect(
      screen.getByText(/produto digital de consumo imediato/)
    ).toBeInTheDocument();
  });

  it("should render submit button with formatted price", () => {
    renderWithQuery(<CheckoutForm productSlug="test" price={4990} />);
    const button = screen.getByRole("button", { name: /Pagar com Pix/ });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("R$ 49,90");
  });

  it("should render trust signal", () => {
    renderWithQuery(<CheckoutForm productSlug="test" price={4990} />);
    expect(screen.getByText("Pagamento seguro")).toBeInTheDocument();
  });

  it("should pre-fill name when defaultName is provided", () => {
    renderWithQuery(
      <CheckoutForm
        productSlug="test"
        price={4990}
        defaultName="Gabriel Silva"
      />
    );
    expect(screen.getByDisplayValue("Gabriel Silva")).toBeInTheDocument();
  });

  it("should pre-fill CPF when defaultCpf is provided", () => {
    renderWithQuery(
      <CheckoutForm
        productSlug="test"
        price={4990}
        defaultCpf="529.982.247-25"
      />
    );
    expect(screen.getByDisplayValue("529.982.247-25")).toBeInTheDocument();
  });

  it("should format CPF as user types", async () => {
    const user = userEvent.setup();
    renderWithQuery(<CheckoutForm productSlug="test" price={4990} />);

    const cpfInput = screen.getByLabelText(/CPF/);
    await user.type(cpfInput, "52998224725");
    expect(cpfInput).toHaveValue("529.982.247-25");
  });

  it("should show PixPayment after successful submit", async () => {
    const { createCheckout } = await import("@/lib/actions/checkout");
    (createCheckout as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      success: true,
      data: {
        orderId: "order-1",
        pixQrCode: "base64image",
        pixPayload: "pix-code",
        pixExpirationDate: new Date(
          Date.now() + 30 * 60 * 1000
        ).toISOString(),
      },
    });

    const user = userEvent.setup();
    renderWithQuery(
      <CheckoutForm productSlug="test-product" price={4990} />
    );

    await user.type(screen.getByLabelText(/Nome completo/), "Gabriel Silva");
    await user.type(screen.getByLabelText(/CPF/), "52998224725");
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: /Pagar com Pix/ }));

    expect(
      await screen.findByText("Escaneie o QR Code")
    ).toBeInTheDocument();
  });
});
