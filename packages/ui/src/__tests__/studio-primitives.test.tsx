import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  AdaptiveSurface,
  DepthSlider,
  GlassInspector,
  MaterialPicker,
  PrismProvider,
  SpatialToolbar,
  usePrism,
} from "../index";

function StudioProbe() {
  const { theme, mode } = usePrism();
  return <span data-testid="studio-probe">{theme}|{mode}</span>;
}

describe("Prism UI Wave 7 optical studio primitives", () => {
  it("renders AdaptiveSurface roles (optical, reading, recessed)", () => {
    const { container } = render(
      <PrismProvider target="self">
        <AdaptiveSurface surfaceRole="optical" specular>
          Optical plane
        </AdaptiveSurface>
        <AdaptiveSurface surfaceRole="reading">
          Reading plane
        </AdaptiveSurface>
        <AdaptiveSurface surfaceRole="recessed">
          Recessed well
        </AdaptiveSurface>
      </PrismProvider>,
    );

    expect(screen.getByText("Optical plane")).toBeInTheDocument();
    expect(screen.getByText("Reading plane")).toBeInTheDocument();
    expect(screen.getByText("Recessed well")).toBeInTheDocument();
    expect(container.querySelector('[data-prism-surface-role="reading"]')).toHaveClass(
      "prism-doc-surface",
    );
  });

  it("switches materials and light/dark mode via MaterialPicker", () => {
    const onChange = vi.fn();
    render(
      <PrismProvider defaultTheme="liquid-glass" defaultMode="light" target="self">
        <StudioProbe />
        <MaterialPicker showModeToggle onValueChange={onChange} />
      </PrismProvider>,
    );

    expect(screen.getByTestId("studio-probe")).toHaveTextContent("liquid-glass|light");

    fireEvent.click(screen.getByRole("radio", { name: /Ceramic/i }));
    expect(onChange).toHaveBeenCalledWith("ceramic");
    expect(screen.getByTestId("studio-probe")).toHaveTextContent("ceramic|light");

    fireEvent.click(screen.getByRole("button", { name: /Daylight Studio/i }));
    expect(screen.getByTestId("studio-probe")).toHaveTextContent("ceramic|dark");
  });

  it("renders DepthSlider with readout and double-click reset", () => {
    const onValueChange = vi.fn();
    render(
      <PrismProvider target="self">
        <DepthSlider
          label="Light Azimuth"
          value={210}
          defaultValue={135}
          min={0}
          max={360}
          unit="°"
          onValueChange={onValueChange}
        />
      </PrismProvider>,
    );

    expect(screen.getByText("Light Azimuth")).toBeInTheDocument();
    const readout = screen.getByRole("button", { name: "210°" });
    fireEvent.doubleClick(readout);
    expect(onValueChange).toHaveBeenCalledWith(135);
  });

  it("renders SpatialToolbar and triggers active tool selection", () => {
    const onSelect = vi.fn();
    render(
      <PrismProvider target="self">
        <SpatialToolbar
          activeId="light"
          onSelect={onSelect}
          items={[
            { id: "light", label: "Key Light", icon: <span>L</span> },
            { id: "lens", label: "Lens", icon: <span>A</span>, dividerBefore: true },
          ]}
          trailing={<span>135°</span>}
        />
      </PrismProvider>,
    );

    expect(screen.getByRole("toolbar")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Key Light/i })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: /Lens/i }));
    expect(onSelect).toHaveBeenCalledWith("lens");
  });

  it("renders GlassInspector sections and telemetry footer", () => {
    render(
      <PrismProvider target="self">
        <GlassInspector
          title="Lighting Inspector"
          subtitle="Studio bench"
          sections={[
            { id: "mat", label: "Material", content: <div>Ceramic matte</div> },
          ]}
          footer="WCAG AA"
        />
      </PrismProvider>,
    );

    expect(screen.getByRole("complementary", { name: "Lighting Inspector" })).toBeInTheDocument();
    expect(screen.getByText("Ceramic matte")).toBeInTheDocument();
    expect(screen.getByText("WCAG AA")).toBeInTheDocument();
  });
});
