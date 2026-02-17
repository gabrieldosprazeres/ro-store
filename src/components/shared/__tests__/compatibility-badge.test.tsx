import { render, screen } from "@testing-library/react";
import { EmulatorBadge, CategoryBadge } from "../compatibility-badge";

describe("EmulatorBadge", () => {
  it("should render rAthena label", () => {
    render(<EmulatorBadge emulator="rathena" />);
    expect(screen.getByText("rAthena")).toBeInTheDocument();
  });

  it("should render Hercules label", () => {
    render(<EmulatorBadge emulator="hercules" />);
    expect(screen.getByText("Hercules")).toBeInTheDocument();
  });

  it("should render Ambos label for both", () => {
    render(<EmulatorBadge emulator="both" />);
    expect(screen.getByText("Ambos")).toBeInTheDocument();
  });
});

describe("CategoryBadge", () => {
  it("should render Script NPC label", () => {
    render(<CategoryBadge category="script_npc" />);
    expect(screen.getByText("Script NPC")).toBeInTheDocument();
  });

  it("should render Plugin C++ label", () => {
    render(<CategoryBadge category="plugin_cpp" />);
    expect(screen.getByText("Plugin C++")).toBeInTheDocument();
  });

  it("should render Visual Mod label", () => {
    render(<CategoryBadge category="visual_mod" />);
    expect(screen.getByText("Visual Mod")).toBeInTheDocument();
  });
});
