import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { IpBindingForm } from "../ip-binding-form";
import { formatDate } from "@/lib/utils";
import { faker } from "@faker-js/faker";

vi.mock("@/lib/actions/license", () => ({
  updateBoundIp: vi.fn(),
}));

vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

const TEST_LICENSE_ID = faker.string.uuid();

describe("IpBindingForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
  it("should show 'Nenhum' when no IP is bound", () => {
    render(
      <IpBindingForm licenseId={TEST_LICENSE_ID} currentIp={null} ipChangedAt={null} />
    );
    expect(screen.getByText("Nenhum")).toBeInTheDocument();
  });

  it("should show current IP when bound", () => {
    render(
      <IpBindingForm
        licenseId={TEST_LICENSE_ID}
        currentIp="192.168.1.100"
        ipChangedAt={null}
      />
    );
    expect(screen.getByText("192.168.1.100")).toBeInTheDocument();
  });

  it("should show input form when not in cooldown", () => {
    render(
      <IpBindingForm licenseId={TEST_LICENSE_ID} currentIp={null} ipChangedAt={null} />
    );
    expect(screen.getByPlaceholderText("Ex: 192.168.1.100")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /vincular/i })
    ).toBeInTheDocument();
  });

  it("should show cooldown message when IP was changed recently", () => {
    const recentDate = new Date().toISOString();
    render(
      <IpBindingForm
        licenseId={TEST_LICENSE_ID}
        currentIp="10.0.0.1"
        ipChangedAt={recentDate}
      />
    );

    const cooldownEnd = new Date(recentDate);
    cooldownEnd.setDate(cooldownEnd.getDate() + 30);

    expect(
      screen.getByText(
        `Próxima alteração disponível em ${formatDate(cooldownEnd)}`
      )
    ).toBeInTheDocument();
    expect(
      screen.queryByPlaceholderText("Ex: 192.168.1.100")
    ).not.toBeInTheDocument();
  });

  it("should show form when cooldown has expired", () => {
    const oldDate = new Date();
    oldDate.setDate(oldDate.getDate() - 31);

    render(
      <IpBindingForm
        licenseId={TEST_LICENSE_ID}
        currentIp="10.0.0.1"
        ipChangedAt={oldDate.toISOString()}
      />
    );

    expect(screen.getByPlaceholderText("Ex: 192.168.1.100")).toBeInTheDocument();
  });

  it("should call updateBoundIp on valid submit", async () => {
    const { updateBoundIp } = await import("@/lib/actions/license");
    const mockUpdate = vi.mocked(updateBoundIp);
    mockUpdate.mockResolvedValueOnce({
      success: true,
      data: { bound_ip: "192.168.1.50", ip_changed_at: new Date().toISOString() },
    });

    const user = userEvent.setup();
    render(
      <IpBindingForm licenseId={TEST_LICENSE_ID} currentIp={null} ipChangedAt={null} />
    );

    await user.type(
      screen.getByPlaceholderText("Ex: 192.168.1.100"),
      "192.168.1.50"
    );
    await user.click(screen.getByRole("button", { name: /vincular/i }));

    await waitFor(() => {
      expect(mockUpdate).toHaveBeenCalledWith({
        licenseId: TEST_LICENSE_ID,
        ip: "192.168.1.50",
      });
    });
  });

  it("should show error toast on failure", async () => {
    const { updateBoundIp } = await import("@/lib/actions/license");
    const { toast } = await import("sonner");
    const mockUpdate = vi.mocked(updateBoundIp);
    mockUpdate.mockResolvedValueOnce({ error: "Licença não encontrada" });

    const user = userEvent.setup();
    render(
      <IpBindingForm licenseId={TEST_LICENSE_ID} currentIp={null} ipChangedAt={null} />
    );

    await user.type(
      screen.getByPlaceholderText("Ex: 192.168.1.100"),
      "192.168.1.50"
    );
    await user.click(screen.getByRole("button", { name: /vincular/i }));

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith("Licença não encontrada");
    });
  });

  it("should show validation error for invalid IP", async () => {
    const user = userEvent.setup();
    render(
      <IpBindingForm licenseId={TEST_LICENSE_ID} currentIp={null} ipChangedAt={null} />
    );

    await user.type(
      screen.getByPlaceholderText("Ex: 192.168.1.100"),
      "invalid"
    );
    await user.click(screen.getByRole("button", { name: /vincular/i }));

    expect(
      await screen.findByText("Endereço IPv4 inválido")
    ).toBeInTheDocument();
  });
});
