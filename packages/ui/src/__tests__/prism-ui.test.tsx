import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  AiPromptConsole,
  Button,
  CeramicToggle,
  CommandPalette,
  FloatingCommandOrb,
  LiquidProgressBar,
  MaterialSwatchLab,
  OpticalCard,
  PRISM_ICON_NAMES,
  PRISM_THEMES,
  PrismProvider,
  RefractionLens,
  SpatialDock,
  TactileDialControl,
  computeAmbientLight,
  computeLightFromPointer,
  usePrism,
} from "../index";

function ThemeProbe() {
  const { theme, mode, lightMode, refraction, setTheme, toggleMode, setRefraction } =
    usePrism();
  return (
    <div>
      <span data-testid="probe-state">
        {theme}|{mode}|{lightMode}|{refraction}
      </span>
      <button type="button" onClick={() => setTheme("ceramic")}>
        set-ceramic
      </button>
      <button type="button" onClick={toggleMode}>
        toggle-mode
      </button>
      <button type="button" onClick={() => setRefraction("vivid")}>
        set-vivid
      </button>
    </div>
  );
}

describe("Prism UI core lighting & provider", () => {
  it("computes normalized light vectors from pointer and ambient orbit", () => {
    const vec = computeLightFromPointer(720, 450, {
      left: 0,
      top: 0,
      width: 1440,
      height: 900,
    });
    expect(vec.x).toBe(50);
    expect(vec.y).toBe(50);
    expect(vec.intensity).toBeGreaterThan(0);

    const orb = computeAmbientLight(1200);
    expect(orb.x).toBeGreaterThanOrEqual(0);
    expect(orb.x).toBeLessThanOrEqual(100);
    expect(orb.angle).toBeGreaterThanOrEqual(0);
    expect(orb.angle).toBeLessThan(360);
  });

  it("switches 5 material themes, light/dark modes, and refraction levels", () => {
    expect(PRISM_THEMES).toHaveLength(5);
    expect(PRISM_ICON_NAMES.length).toBeGreaterThanOrEqual(48);

    render(
      <PrismProvider defaultTheme="liquid-glass" defaultMode="dark" target="self">
        <ThemeProbe />
      </PrismProvider>,
    );

    expect(screen.getByTestId("probe-state")).toHaveTextContent(
      "liquid-glass|dark|pointer|subtle",
    );

    fireEvent.click(screen.getByText("set-ceramic"));
    fireEvent.click(screen.getByText("toggle-mode"));
    fireEvent.click(screen.getByText("set-vivid"));

    expect(screen.getByTestId("probe-state")).toHaveTextContent(
      "ceramic|light|pointer|vivid",
    );
  });
});

describe("Prism UI components & signature optical blocks", () => {
  it("renders interactive Button, CeramicToggle, and LiquidProgressBar", () => {
    const onClick = vi.fn();
    const onToggle = vi.fn();

    render(
      <PrismProvider target="self">
        <Button variant="primary" onClick={onClick}>
          Launch Optical Rig
        </Button>
        <CeramicToggle label="Specular Rim" onCheckedChange={onToggle} />
        <LiquidProgressBar value={68} label="Calibration" />
      </PrismProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Launch Optical Rig" }));
    expect(onClick).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("switch"));
    expect(onToggle).toHaveBeenCalledWith(true);

    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "68");
  });

  it("renders OpticalCard, SpatialDock, FloatingCommandOrb, RefractionLens, and TactileDialControl", () => {
    const onDock = vi.fn();
    const onDial = vi.fn();

    render(
      <PrismProvider target="self">
        <OpticalCard tilt>Glass content</OpticalCard>
        <SpatialDock
          activeId="home"
          onSelect={onDock}
          items={[
            { id: "home", label: "Home", icon: <span>H</span> },
            { id: "lab", label: "Lab", icon: <span>L</span> },
          ]}
        />
        <FloatingCommandOrb state="thinking" label="Prism Orb" />
        <RefractionLens title="Stage Alpha" />
        <TactileDialControl label="Cabin Temp" value={22} onChange={onDial} />
      </PrismProvider>,
    );

    expect(screen.getByText("Glass content")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Lab" }));
    expect(onDock).toHaveBeenCalledWith("lab");

    expect(screen.getByText("Prism Orb")).toBeInTheDocument();
    expect(screen.getByText("Stage Alpha")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Increase Cabin Temp" }));
    expect(onDial).toHaveBeenCalledWith(23);
  });

  it("supports CommandPalette filtering, AiPromptConsole messaging, and MaterialSwatchLab switching", () => {
    const onSelect = vi.fn();
    const onTheme = vi.fn();

    render(
      <PrismProvider target="self">
        <CommandPalette
          items={[
            { id: "1", label: "Switch to Obsidian", onSelect },
            { id: "2", label: "Open Light Lab", onSelect: vi.fn() },
          ]}
        />
        <AiPromptConsole />
        <MaterialSwatchLab onSelectTheme={onTheme} />
      </PrismProvider>,
    );

    const search = screen.getByPlaceholderText(/Search commands/i);
    fireEvent.change(search, { target: { value: "Obsidian" } });
    fireEvent.click(screen.getByText("Switch to Obsidian"));
    expect(onSelect).toHaveBeenCalledTimes(1);

    const promptInput = screen.getByPlaceholderText(/Ask Prism AI/i);
    fireEvent.change(promptInput, { target: { value: "Build glass navbar" } });
    fireEvent.submit(promptInput.closest("form")!);
    expect(screen.getByText("Build glass navbar")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Anodized/i }));
    expect(onTheme).toHaveBeenCalledWith("anodized");
  });
});
