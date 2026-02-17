import { render, screen } from "@testing-library/react";
import { PaymentStatus } from "../payment-status";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const mockPush = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
}));

let mockStatus = "pending";
vi.mock("@/hooks/use-payment-status", () => ({
  usePaymentStatus: () => ({ data: { status: mockStatus } }),
}));

function renderWithQuery(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>
  );
}

describe("PaymentStatus", () => {
  beforeEach(() => {
    mockPush.mockClear();
    mockStatus = "pending";
  });

  it("should show waiting message when pending", () => {
    mockStatus = "pending";
    renderWithQuery(<PaymentStatus orderId="order-1" />);
    expect(screen.getByText("Aguardando pagamento...")).toBeInTheDocument();
  });

  it("should show confirmed message when paid", () => {
    mockStatus = "paid";
    renderWithQuery(<PaymentStatus orderId="order-1" />);
    expect(screen.getByText("Pagamento confirmado!")).toBeInTheDocument();
  });

  it("should show cancelled message when cancelled", () => {
    mockStatus = "cancelled";
    renderWithQuery(<PaymentStatus orderId="order-1" />);
    expect(screen.getByText("Pagamento cancelado.")).toBeInTheDocument();
  });
});
