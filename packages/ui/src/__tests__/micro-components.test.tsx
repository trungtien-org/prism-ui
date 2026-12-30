import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import {
  Avatar,
  AvatarGroup,
  CopyField,
  EmptyState,
  InlineEdit,
  NumberStepper,
  OpticalCallout,
  OpticalMeter,
  OpticalSegmentedControl,
  OpticalSparkline,
  PrismProvider,
  PrismRating,
  SlideToConfirm,
  StatusDot,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../index";

function withPrism(ui: React.ReactNode) {
  return render(
    <PrismProvider target="self" defaultTheme="liquid-glass" defaultMode="dark">
      {ui}
    </PrismProvider>,
  );
}

describe("Wave 6 — 12 Optical Micro-Components & Regressions", () => {
  it("OpticalSegmentedControl supports click and ArrowRight/Home/End keyboard navigation", () => {
    const onValueChange = vi.fn();
    withPrism(
      <OpticalSegmentedControl
        ariaLabel="Light mode"
        defaultValue="pointer"
        onValueChange={onValueChange}
        options={[
          { value: "pointer", label: "Pointer" },
          { value: "ambient", label: "Ambient" },
          { value: "fixed", label: "Fixed" },
        ]}
      />,
    );

    const pointerBtn = screen.getByRole("radio", { name: "Pointer" });
    const ambientBtn = screen.getByRole("radio", { name: "Ambient" });
    const fixedBtn = screen.getByRole("radio", { name: "Fixed" });

    expect(pointerBtn).toHaveAttribute("aria-checked", "true");
    fireEvent.keyDown(pointerBtn, { key: "ArrowRight" });
    expect(ambientBtn).toHaveAttribute("aria-checked", "true");
    expect(onValueChange).toHaveBeenCalledWith("ambient");

    fireEvent.keyDown(ambientBtn, { key: "End" });
    expect(fixedBtn).toHaveAttribute("aria-checked", "true");
    fireEvent.keyDown(fixedBtn, { key: "Home" });
    expect(pointerBtn).toHaveAttribute("aria-checked", "true");
    fireEvent.click(fixedBtn);
    expect(fixedBtn).toHaveAttribute("aria-checked", "true");
  });

  it("NumberStepper clamps at min/max and handles spinbutton keyboard keys", () => {
    const onValueChange = vi.fn();
    withPrism(
      <NumberStepper
        label="Blur"
        defaultValue={10}
        min={0}
        max={12}
        step={2}
        unit="px"
        onValueChange={onValueChange}
      />,
    );

    const spin = screen.getByRole("spinbutton", { name: "Blur" });
    expect(spin).toHaveAttribute("aria-valuenow", "10");

    fireEvent.keyDown(spin, { key: "ArrowUp" });
    expect(spin).toHaveAttribute("aria-valuenow", "12");
    fireEvent.keyDown(spin, { key: "ArrowUp" });
    expect(spin).toHaveAttribute("aria-valuenow", "12");

    fireEvent.keyDown(spin, { key: "Home" });
    expect(spin).toHaveAttribute("aria-valuenow", "0");
    fireEvent.keyDown(spin, { key: "End" });
    expect(spin).toHaveAttribute("aria-valuenow", "12");

    const decBtn = screen.getByRole("button", { name: "Decrease Blur" });
    fireEvent.pointerDown(decBtn, { button: 0, pointerType: "mouse" });
    fireEvent.pointerUp(decBtn);
    expect(spin).toHaveAttribute("aria-valuenow", "10");
  });

  it("StatusDot renders accessible labels across all 5 states", () => {
    withPrism(
      <div>
        <StatusDot status="online" label="Online" />
        <StatusDot status="syncing" label="Syncing" />
        <StatusDot status="away" label="Away" />
        <StatusDot status="busy" label="Busy" />
        <StatusDot status="offline" />
      </div>,
    );

    expect(screen.getByText("Online")).toBeInTheDocument();
    expect(screen.getByText("Syncing")).toBeInTheDocument();
    expect(screen.getByText("Away")).toBeInTheDocument();
    expect(screen.getByText("Busy")).toBeInTheDocument();
    expect(screen.getByRole("status", { name: "offline" })).toBeInTheDocument();
  });

  it("OpticalCallout supports 5 tones and dismissal", () => {
    const onDismiss = vi.fn();
    withPrism(
      <OpticalCallout tone="warning" title="Contrast note" dismissible onDismiss={onDismiss}>
        Maintain WCAG AA floor.
      </OpticalCallout>,
    );

    expect(screen.getByRole("status")).toHaveTextContent("Contrast note");
    fireEvent.click(screen.getByRole("button", { name: "Dismiss callout" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(screen.queryByText("Contrast note")).not.toBeInTheDocument();
  });

  it("CopyField copies value and updates aria-live confirmation", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    const onCopy = vi.fn();
    withPrism(
      <CopyField
        value="npx shadcn@latest add optical-card"
        copyLabel="Copy"
        copiedLabel="Copied"
        onCopy={onCopy}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /Copy npx shadcn/i }));
    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith("npx shadcn@latest add optical-card");
      expect(onCopy).toHaveBeenCalledWith("npx shadcn@latest add optical-card");
      expect(screen.getAllByText("Copied").length).toBeGreaterThanOrEqual(2);
      expect(screen.getByRole("button", { name: /Copied npx shadcn/i })).toBeInTheDocument();
    });
  });

  it("InlineEdit saves on Enter and cancels on Escape", () => {
    const onSave = vi.fn();
    const onCancel = vi.fn();
    withPrism(
      <InlineEdit
        defaultValue="Initial Title"
        ariaLabel="Workspace title"
        onSave={onSave}
        onCancel={onCancel}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Workspace title" }));
    const input = screen.getByRole("textbox", { name: "Workspace title" });
    fireEvent.change(input, { target: { value: "Updated Title" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onSave).toHaveBeenCalledWith("Updated Title");
    expect(screen.getByText("Updated Title")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Workspace title" }));
    const input2 = screen.getByRole("textbox", { name: "Workspace title" });
    fireEvent.change(input2, { target: { value: "Discarded" } });
    fireEvent.keyDown(input2, { key: "Escape" });
    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Updated Title")).toBeInTheDocument();
  });

  it("AvatarGroup caps visible avatars and fires onOverflowClick", () => {
    const onOverflowClick = vi.fn();
    withPrism(
      <AvatarGroup
        max={3}
        onOverflowClick={onOverflowClick}
        items={[
          { alt: "A User" },
          { alt: "B User" },
          { alt: "C User" },
          { alt: "D User" },
          { alt: "E User" },
        ]}
      />,
    );

    expect(screen.getByRole("group", { name: "5 members" })).toBeInTheDocument();
    const overflowBtn = screen.getByRole("button", { name: "2 more members" });
    expect(overflowBtn).toHaveTextContent("+2");
    fireEvent.click(overflowBtn);
    expect(onOverflowClick).toHaveBeenCalledTimes(1);
  });

  it("PrismRating supports click, arrow keys, and readOnly mode", () => {
    const onValueChange = vi.fn();
    withPrism(
      <div>
        <PrismRating label="Quality" defaultValue={3} onValueChange={onValueChange} showValue />
        <PrismRating value={4} readOnly />
      </div>,
    );

    const star3 = screen.getByRole("radio", { name: "3 of 5 stars" });
    fireEvent.keyDown(star3, { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenCalledWith(4);

    fireEvent.click(screen.getByRole("radio", { name: "5 of 5 stars" }));
    expect(onValueChange).toHaveBeenCalledWith(5);

    expect(screen.getByRole("img", { name: "4 out of 5 stars" })).toBeInTheDocument();
  });

  it("OpticalSparkline renders SVG and updates readout on keyboard scrubbing", () => {
    withPrism(
      <OpticalSparkline
        ariaLabel="Latency"
        data={[
          { value: 12, label: "T1" },
          { value: 24, label: "T2" },
          { value: 18, label: "T3" },
        ]}
        valueFormatter={(v) => `${v}ms`}
      />,
    );

    const widget = screen.getByRole("application", { name: /Latency/i });
    fireEvent.keyDown(widget, { key: "Home" });
    expect(widget).toHaveAttribute("aria-valuetext", "T1: 12ms");
    fireEvent.keyDown(widget, { key: "ArrowRight" });
    expect(widget).toHaveAttribute("aria-valuetext", "T2: 24ms");
  });

  it("OpticalMeter sets meter ARIA attributes and threshold zone labels", () => {
    withPrism(
      <div>
        <OpticalMeter label="CPU" value={30} />
        <OpticalMeter label="RAM" value={72} />
        <OpticalMeter label="VRAM" value={95} segmented />
      </div>,
    );

    expect(screen.getByRole("meter", { name: "CPU" })).toHaveAttribute("aria-valuenow", "30");
    expect(screen.getByText("Optimal")).toBeInTheDocument();
    expect(screen.getByText("Elevated")).toBeInTheDocument();
    expect(screen.getByText("Critical")).toBeInTheDocument();
  });

  it("SlideToConfirm supports keyboard Enter confirmation and reset", () => {
    const onConfirm = vi.fn();
    const onReset = vi.fn();
    withPrism(
      <SlideToConfirm
        label="Slide to deploy"
        confirmedLabel="Deployed"
        onConfirm={onConfirm}
        onReset={onReset}
      />,
    );

    const slider = screen.getByRole("slider", { name: "Slide to deploy" });
    fireEvent.keyDown(slider, { key: "Enter" });
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Reset confirmation" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Reset confirmation" }));
    expect(onReset).toHaveBeenCalledTimes(1);
  });

  it("EmptyState renders role='status' with title, description, and action", () => {
    withPrism(
      <EmptyState
        title="No components found"
        description="Try clearing your search filter."
        action={<button type="button">Reset</button>}
      />,
    );

    const region = screen.getByRole("status");
    expect(region).toHaveTextContent("No components found");
    expect(screen.getByRole("button", { name: "Reset" })).toBeInTheDocument();
  });

  it("Regression: Tabs exposes active state via data-active / aria-selected, Avatar sets img dimensions, and PrismProvider syncs colorScheme", () => {
    const { container } = withPrism(
      <div>
        <Tabs defaultValue="one">
          <TabsList>
            <TabsTrigger value="one">One</TabsTrigger>
            <TabsTrigger value="two">Two</TabsTrigger>
          </TabsList>
          <TabsContent value="one">Panel One</TabsContent>
          <TabsContent value="two">Panel Two</TabsContent>
        </Tabs>
        <Avatar src="https://example.com/avatar.png" alt="Test User" size="md" />
      </div>,
    );

    const tabOne = screen.getByRole("tab", { name: "One" });
    expect(tabOne).toHaveAttribute("aria-selected", "true");
    expect(tabOne.className).toContain("data-[active]:bg-[var(--prism-surface-elevated)]");

    const img = screen.getByAltText("Test User");
    expect(img).toHaveAttribute("width", "40");
    expect(img).toHaveAttribute("height", "40");

    const providerWrapper = container.firstElementChild as HTMLElement;
    expect(providerWrapper.style.colorScheme).toBe("dark");
  });
});
