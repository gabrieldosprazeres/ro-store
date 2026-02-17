import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BuyButton } from "../buy-button";

const mockPush = vi.fn();
let mockUser: { id: string } | null = null;
let mockIsLoading = false;

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
}));

vi.mock("@/hooks/use-auth", () => ({
  useAuth: () => ({ user: mockUser, isLoading: mockIsLoading }),
}));

describe("BuyButton", () => {
  beforeEach(() => {
    mockPush.mockClear();
    mockUser = null;
    mockIsLoading = false;
  });

  it("should render button with formatted price", () => {
    render(<BuyButton slug="test-product" price={4990} />);
    const button = screen.getByRole("button");
    expect(button).toHaveTextContent("Comprar");
    expect(button).toHaveTextContent("R$ 49,90");
  });

  it("should redirect to login with redirect param when not authenticated", async () => {
    const user = userEvent.setup();
    mockUser = null;
    render(<BuyButton slug="my-product" price={2990} />);

    await user.click(screen.getByRole("button"));
    expect(mockPush).toHaveBeenCalledWith(
      "/login?redirect=/checkout/my-product"
    );
  });

  it("should redirect to checkout when authenticated", async () => {
    const user = userEvent.setup();
    mockUser = { id: "user-123" };
    render(<BuyButton slug="my-product" price={2990} />);

    await user.click(screen.getByRole("button"));
    expect(mockPush).toHaveBeenCalledWith("/checkout/my-product");
  });

  it("should be disabled while auth is loading", () => {
    mockIsLoading = true;
    render(<BuyButton slug="test" price={1000} />);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("should not be disabled when auth is loaded", () => {
    mockIsLoading = false;
    render(<BuyButton slug="test" price={1000} />);
    expect(screen.getByRole("button")).not.toBeDisabled();
  });
});
