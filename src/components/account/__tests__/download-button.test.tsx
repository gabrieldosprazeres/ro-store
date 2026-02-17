import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DownloadButton } from "../download-button";
import { DISCORD_INVITE_URL } from "@/lib/constants";

vi.mock("@/lib/actions/download", () => ({
  generateDownloadUrl: vi.fn(),
}));

vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

describe("DownloadButton", () => {
  it("should render download button with remaining count", () => {
    render(<DownloadButton orderId="123" currentDownloads={2} />);
    expect(
      screen.getByRole("button", { name: /baixar arquivo/i })
    ).toBeInTheDocument();
    expect(screen.getByText("3 downloads restantes")).toBeInTheDocument();
  });

  it("should show singular form when 1 download remaining", () => {
    render(<DownloadButton orderId="123" currentDownloads={4} />);
    expect(screen.getByText("1 download restante")).toBeInTheDocument();
  });

  it("should show limit reached state when downloads exhausted", () => {
    render(<DownloadButton orderId="123" currentDownloads={5} />);
    expect(
      screen.getByText("Limite de downloads atingido")
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /limite de downloads/i })
    ).toBeDisabled();
  });

  it("should show Discord link when limit reached", () => {
    render(<DownloadButton orderId="123" currentDownloads={5} />);
    const discordLink = screen.getByText("Fale conosco no Discord").closest("a");
    expect(discordLink).toHaveAttribute("href", DISCORD_INVITE_URL);
    expect(discordLink).toHaveAttribute("target", "_blank");
    expect(discordLink).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("should call generateDownloadUrl on click", async () => {
    const { generateDownloadUrl } = await import("@/lib/actions/download");
    const mockGenerate = vi.mocked(generateDownloadUrl);
    mockGenerate.mockResolvedValueOnce({
      success: true,
      data: { url: "https://example.com/file.zip", remaining: 3 },
    });

    const user = userEvent.setup();
    render(<DownloadButton orderId="order-1" currentDownloads={1} />);
    await user.click(screen.getByRole("button", { name: /baixar arquivo/i }));

    expect(mockGenerate).toHaveBeenCalledWith("order-1");
  });

  it("should show error toast on failure", async () => {
    const { generateDownloadUrl } = await import("@/lib/actions/download");
    const { toast } = await import("sonner");
    const mockGenerate = vi.mocked(generateDownloadUrl);
    mockGenerate.mockResolvedValueOnce({ error: "Limite de downloads atingido" });

    const user = userEvent.setup();
    render(<DownloadButton orderId="order-1" currentDownloads={0} />);
    await user.click(screen.getByRole("button", { name: /baixar arquivo/i }));

    expect(toast.error).toHaveBeenCalledWith("Limite de downloads atingido");
  });

  it("should respect custom maxDownloads prop", () => {
    render(
      <DownloadButton orderId="123" currentDownloads={2} maxDownloads={3} />
    );
    expect(screen.getByText("1 download restante")).toBeInTheDocument();
  });
});
