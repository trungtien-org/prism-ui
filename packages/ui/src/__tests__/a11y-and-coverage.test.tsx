import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  Accordion,
  Alert,
  AmbientWeatherGlass,
  AnnouncementBar,
  AppShell,
  Avatar,
  Badge,
  BentoSpotlightGrid,
  Breadcrumb,
  Card,
  Carousel,
  Checkbox,
  CodeBlock,
  Collapsible,
  ControlCenter,
  Countdown,
  DataFlow,
  DatePicker,
  ExportPanel,
  FileDropzone,
  FloatingCommandOrb,
  FolderDeck,
  FullChat,
  GlassMetricStrip,
  Input,
  InputGroup,
  Kbd,
  Label,
  Leaderboard,
  LightRigControlBar,
  MarketingShowcase,
  MaterialSwatchLab,
  Optical404,
  OpticalChart,
  OpticalMediaPlayer,
  PRISM_THEME_IDS,
  Pagination,
  PalettePicker,
  PricingGlassMatrix,
  PrismProvider,
  Progress,
  PromptLibrary,
  Questionnaire,
  RadioGroup,
  Resizable,
  ScrollArea,
  Separator,
  Skeleton,
  Slider,
  SmartDeviceTile,
  SpatialNotificationStack,
  SpatialWindow,
  Spinner,
  StatMetric,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  Timeline,
  UptimeHeatmap,
  usePrism,
} from "../index";

function A11yProbe() {
  const { reducedMotion, reducedTransparency, theme, mode } = usePrism();
  return (
    <div data-testid="a11y-probe">
      {theme}|{mode}|rm:{String(reducedMotion)}|rt:{String(reducedTransparency)}
    </div>
  );
}

describe("Prism UI v2.2 accessibility & OS preference listeners", () => {
  it("listens to OS prefers-reduced-motion and prefers-reduced-transparency", () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches:
        query === "(prefers-reduced-motion: reduce)" ||
        query === "(prefers-reduced-transparency: reduce)",
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    try {
      const { container } = render(
        <PrismProvider target="self" defaultTheme="obsidian" defaultMode="dark">
          <A11yProbe />
        </PrismProvider>,
      );

      expect(screen.getByTestId("a11y-probe")).toHaveTextContent(
        "obsidian|dark|rm:true|rt:true",
      );
      const wrapper = container.firstElementChild as HTMLElement;
      expect(wrapper.getAttribute("data-prism-reduced-motion")).toBe("true");
      expect(wrapper.getAttribute("data-prism-reduced-transparency")).toBe("true");
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });

  it("provides accessible switch labels on SmartDeviceTile and Switch", () => {
    const onToggle = vi.fn();
    render(
      <PrismProvider target="self" defaultTheme="obsidian" defaultMode="dark">
        <SmartDeviceTile
          name="Atelier Lamp"
          room="Studio"
          statusText="2700K"
          icon={<span>L</span>}
          active
          onToggle={onToggle}
        />
        <Switch defaultChecked label="Specular Mode" />
      </PrismProvider>,
    );

    const tileSwitch = screen.getByRole("switch", { name: "Toggle Atelier Lamp" });
    expect(tileSwitch).toBeInTheDocument();
    fireEvent.click(tileSwitch);
    expect(onToggle).toHaveBeenCalledWith(false);
    expect(screen.getByRole("switch", { name: "Specular Mode" })).toBeInTheDocument();
  });

  it("renders bilingual Optical404 and dispatches route navigation", () => {
    const onSuggest = vi.fn();
    const onHome = vi.fn();
    render(
      <PrismProvider target="self">
        <Optical404
          pathLabel="/unknown-route"
          locale="vi"
          onNavigateSuggestion={onSuggest}
          onReturnHome={onHome}
        />
      </PrismProvider>,
    );

    expect(screen.getByText(/Khúc Xạ Ngoài Vùng/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "/components" }));
    expect(onSuggest).toHaveBeenCalledWith("/components");
    fireEvent.click(screen.getByRole("button", { name: /Quay về Trang chủ/i }));
    expect(onHome).toHaveBeenCalledTimes(1);
  });

  it("adapts FloatingCommandOrb cleanly across all 5 physical materials", () => {
    for (const mat of PRISM_THEME_IDS) {
      const { unmount } = render(
        <PrismProvider target="self" defaultTheme={mat} defaultMode="dark">
          <FloatingCommandOrb state="thinking" label={`Orb-${mat}`} />
        </PrismProvider>,
      );
      expect(screen.getByRole("button", { name: `Orb-${mat}` })).toBeInTheDocument();
      unmount();
    }
  });

  it("renders full catalog of Base UI & Optical Blocks without errors", () => {
    render(
      <PrismProvider target="self" defaultTheme="ceramic" defaultMode="light">
        <Badge>Ceramic</Badge>
        <Card>Card Content</Card>
        <Label htmlFor="demo-in">Email</Label>
        <Input id="demo-in" placeholder="you@prism.dev" />
        <Textarea placeholder="Notes" />
        <InputGroup prefix="https://" suffix=".json" placeholder="prism" />
        <Checkbox label="Enable refraction" />
        <RadioGroup
          options={[
            { value: "a", label: "Option A" },
            { value: "b", label: "Option B" },
          ]}
          defaultValue="a"
        />
        <Slider label="Blur" defaultValue={16} />
        <Tabs defaultValue="t1">
          <TabsList>
            <TabsTrigger value="t1">Tab 1</TabsTrigger>
          </TabsList>
          <TabsContent value="t1">Panel 1</TabsContent>
        </Tabs>
        <Collapsible title="More details">Hidden details</Collapsible>
        <Accordion items={[{ value: "a", title: "FAQ", content: "Answer" }]} />
        <Alert title="WCAG AA">Contrast verified</Alert>
        <AnnouncementBar message="Prism UI v2.2 released" />
        <Progress value={72} />
        <Spinner />
        <Countdown initialSeconds={3600} />
        <Avatar alt="Minh Anh" />
        <Separator />
        <Skeleton className="h-4 w-24" />
        <Breadcrumb items={[{ label: "Home" }, { label: "Docs" }]} />
        <Pagination page={1} totalPages={5} onPageChange={() => {}} />
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Material</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Anodized</TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <Kbd>⌘K</Kbd>
        <ScrollArea className="h-16">Scrollable content</ScrollArea>
        <StatMetric label="Items" value="101" delta="+100%" />
        <CodeBlock code="const x = 1;" />
        <Carousel slides={[{ id: "1", content: <div>S1</div> }]} />
        <FileDropzone />
        <DatePicker />
        <Resizable first={<div>L</div>} second={<div>R</div>} />
        <AmbientWeatherGlass />
        <MaterialSwatchLab locale="vi" />
        <BentoSpotlightGrid
          items={[{ id: "1", title: "Bento", description: "Spotlight" }]}
        />
        <LightRigControlBar locale="vi" />
        <GlassMetricStrip
          items={[{ id: "1", label: "FPS", value: "60", delta: "+0%", sparkline: [10, 20, 30] }]}
        />
        <SpatialNotificationStack
          items={[{ id: "n1", app: "Prism", title: "Ready", message: "Synced", time: "1m" }]}
        />
        <OpticalMediaPlayer />
        <PricingGlassMatrix
          tiers={[
            {
              id: "free",
              name: "Open Source",
              price: "$0",
              period: "/ forever",
              description: "All 101+ items",
              features: ["5 Materials", "shadcn Registry"],
              ctaLabel: "Install",
            },
          ]}
        />
        <DataFlow />
        <Timeline />
        <UptimeHeatmap />
        <OpticalChart />
        <Leaderboard />
        <FullChat />
        <PromptLibrary />
        <AppShell>Shell body</AppShell>
        <ControlCenter />
        <ExportPanel />
        <PalettePicker />
        <Questionnaire />
        <SpatialWindow title="Inspector">Window body</SpatialWindow>
        <FolderDeck />
        <MarketingShowcase />
      </PrismProvider>,
    );

    expect(screen.getByText("Card Content")).toBeInTheDocument();
    expect(screen.getByText("Prism UI v2.2 released")).toBeInTheDocument();
    expect(screen.getByText("Window body")).toBeInTheDocument();
  });
});
