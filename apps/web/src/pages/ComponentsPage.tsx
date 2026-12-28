import * as React from "react";
import {
  Accordion,
  Alert,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CeramicToggle,
  Checkbox,
  CommandPalette,
  Dialog,
  DropdownMenu,
  Input,
  Kbd,
  LiquidProgressBar,
  OpticalCard,
  PRISM_ICONS,
  PRISM_ICON_NAMES,
  Pagination,
  Popover,
  PricingGlassMatrix,
  Progress,
  RadioGroup,
  SearchIcon,
  Select,
  Separator,
  Sheet,
  Skeleton,
  Slider,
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
  Toast,
  Tooltip,
  TrendUpIcon,
  ZapIcon,
} from "prism-ui";
import { COPY, type Locale } from "../i18n/translations";

interface ComponentsPageProps {
  locale: Locale;
}

export function ComponentsPage({ locale }: ComponentsPageProps) {
  const t = COPY[locale];
  const [sliderVal, setSliderVal] = React.useState(68);
  const [pageNum, setPageNum] = React.useState(2);
  const [iconQuery, setIconQuery] = React.useState("");
  const [selectedSurface, setSelectedSurface] = React.useState("liquid-glass");
  const [toastVisible, setToastVisible] = React.useState(true);
  const [lastCmd, setLastCmd] = React.useState<string>("");

  const filteredIcons = React.useMemo(() => {
    const q = iconQuery.trim().toLowerCase();
    if (!q) return PRISM_ICON_NAMES;
    return PRISM_ICON_NAMES.filter((name) => name.toLowerCase().includes(q));
  }, [iconQuery]);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 pt-8 pb-20">
      <div className="flex flex-col gap-2">
        <Badge variant="accent" className="w-fit">
          33 BASE UI · 15 BLOCKS · 52 ICONS
        </Badge>
        <h1 className="prism-display text-3xl font-bold text-[var(--prism-fg)] sm:text-4xl">
          {t.components.title}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[var(--prism-fg-secondary)]">
          {t.components.subtitle}
        </p>
      </div>

      {/* Section 1: Buttons, Badges, Inputs, Forms */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>
              {locale === "vi" ? "Nút bấm & Huy hiệu" : "Buttons & Semantic Badges"}
            </CardTitle>
            <CardDescription>
              {locale === "vi"
                ? "Phản hồi xúc giác kết hợp đổ bóng đa tầng và âm gõ gốm/kính."
                : "Tactile spring press physics with layered specular shadows and acoustic cues."}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="flex flex-wrap gap-2.5">
              <Button variant="primary">Primary</Button>
              <Button variant="glass">Optical Glass</Button>
              <Button variant="soft">Soft Tint</Button>
              <Button variant="outline">Hairline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
            </div>
            <Separator />
            <div className="flex flex-wrap gap-2">
              <Badge variant="glass">Glass</Badge>
              <Badge variant="accent" dot>
                Active Light
              </Badge>
              <Badge variant="success" dot>
                WCAG AA Pass
              </Badge>
              <Badge variant="warning">Refraction Vivid</Badge>
              <Badge variant="danger">Alert</Badge>
              <Badge variant="info">v1.0.0</Badge>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Avatar alt="Minh Anh" status="online" />
              <Avatar alt="Kenji Sato" status="busy" />
              <Avatar alt="Linh Pham" status="away" />
              <div className="flex items-center gap-1.5 text-xs text-[var(--prism-muted)]">
                <span>Shortcut:</span>
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              {locale === "vi" ? "Điều khiển Biểu mẫu" : "Tactile Form Controls"}
            </CardTitle>
            <CardDescription>
              {locale === "vi"
                ? "CeramicToggle, Switch, Checkbox, Select, Slider và Input chuẩn @base-ui/react."
                : "CeramicToggle, Switch, Checkbox, Select, Slider, and Input on @base-ui/react."}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <Input
                placeholder={
                  locale === "vi" ? "Tìm kiếm bề mặt..." : "Search optical surfaces..."
                }
                leadingIcon={<SearchIcon size={15} />}
              />
              <Select
                ariaLabel="Select surface"
                value={selectedSurface}
                onValueChange={setSelectedSurface}
                options={[
                  { value: "liquid-glass", label: "Liquid Glass" },
                  { value: "acrylic", label: "Frosted Acrylic" },
                  { value: "ceramic", label: "Japanese Ceramic" },
                  { value: "anodized", label: "Anodized Aluminum" },
                  { value: "obsidian", label: "Smoked Obsidian" },
                ]}
              />
            </div>
            <Textarea
              rows={2}
              placeholder={
                locale === "vi"
                  ? "Ghi chú thiết kế tiếng Việt có dấu sắc nét: Kính lỏng quang học phản chiếu ánh sáng thực..."
                  : "Optical design notes with crisp diacritic spacing..."
              }
            />
            <Slider
              label={locale === "vi" ? "Cường độ Specular" : "Specular Intensity"}
              value={sliderVal}
              onValueChange={setSliderVal}
              valueSuffix="%"
            />
            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <CeramicToggle defaultChecked label="Ceramic Rocker" />
              <Switch defaultChecked label="Auto Light Rig" />
              <Checkbox defaultChecked label="WCAG Guard" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Section 2: Overlays, Navigation, Feedback */}
      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="flex flex-col justify-between gap-4">
          <CardHeader className="pb-2">
            <CardTitle>
              {locale === "vi" ? "Lớp phủ & Menu" : "Overlays & Menus"}
            </CardTitle>
            <CardDescription>
              Dialog, Sheet, Popover, Tooltip & DropdownMenu.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              <Dialog
                title={locale === "vi" ? "Hiệu chỉnh Quang học" : "Optical Calibration"}
                description={
                  locale === "vi"
                    ? "Hộp thoại nổi với lớp làm mờ nền và viền specular động."
                    : "Floating modal surface with frosted backdrop and chamfered specular border."
                }
                trigger={<Button variant="primary" size="sm">{t.components.openDialog}</Button>}
                footer={<Button variant="glass" size="sm">Done</Button>}
              >
                <LiquidProgressBar value={92} label="Contrast Score" tone="success" />
              </Dialog>

              <Sheet
                title={locale === "vi" ? "Ngăn kéo Vật liệu" : "Material Inspector"}
                description="Slide-over translucent drawer"
                trigger={<Button variant="glass" size="sm">{t.components.openSheet}</Button>}
              >
                <p className="leading-relaxed">
                  {locale === "vi"
                    ? "Mọi lớp phủ trong Prism UI tự động thừa hưởng chất liệu và góc sáng hiện tại."
                    : "Every overlay in Prism UI automatically inherits the active material tokens and specular lighting angle."}
                </p>
              </Sheet>
            </div>

            <div className="flex flex-wrap gap-2">
              <Popover
                trigger={<Button variant="soft" size="sm">Popover</Button>}
              >
                <p className="font-semibold text-[var(--prism-fg)]">Specular Popover</p>
                <p className="mt-1 text-xs text-[var(--prism-muted)]">
                  Floating translucent surface anchored cleanly via @base-ui/react.
                </p>
              </Popover>

              <Tooltip content="60fps pointer-reactive specular rim">
                <Button variant="outline" size="sm">Hover Tooltip</Button>
              </Tooltip>

              <DropdownMenu
                trigger={<Button variant="glass" size="sm">Actions ▾</Button>}
                items={[
                  { id: "copy", label: "Copy Registry URL", shortcut: "⌘C" },
                  { id: "light", label: "Reset Light Rig", shortcut: "⌘R" },
                  { id: "del", label: "Clear Cache", danger: true },
                ]}
              />
            </div>

            <Separator />
            <Breadcrumb
              items={[
                { label: "Prism UI" },
                { label: "Materials" },
                { label: "Liquid Glass" },
              ]}
            />
            <Pagination page={pageNum} totalPages={4} onPageChange={setPageNum} />
          </CardContent>
        </Card>

        <Card className="flex flex-col gap-4">
          <CardHeader className="pb-1">
            <CardTitle>
              {locale === "vi" ? "Trạng thái & Tiến trình" : "Progress, Alerts & Toast"}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3.5">
            <LiquidProgressBar value={76} label="Refraction Pipeline" tone="spectrum" />
            <Progress value={62} label="Registry Sync" showValue />
            <Alert
              tone="success"
              title={locale === "vi" ? "Tương phản đạt chuẩn WCAG AA" : "WCAG AA Contrast Verified"}
              description={
                locale === "vi"
                  ? "Tất cả 5 chất liệu đều vượt tỷ lệ tương phản 4.5:1."
                  : "All 5 materials exceed 4.5:1 body text contrast across Light & Dark."
              }
            />
            {toastVisible ? (
              <Toast
                tone="default"
                title="Light Rig Active"
                description="Specular angle synced at 60fps."
                onDismiss={() => setToastVisible(false)}
              />
            ) : (
              <Button size="sm" variant="soft" onClick={() => setToastVisible(true)}>
                Restore Toast
              </Button>
            )}
          </CardContent>
        </Card>

        <Card className="flex flex-col gap-4">
          <CardHeader className="pb-1">
            <CardTitle>Tabs, Radio & Accordion</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Tabs defaultValue="optics">
              <TabsList>
                <TabsTrigger value="optics">Optics</TabsTrigger>
                <TabsTrigger value="motion">Motion</TabsTrigger>
                <TabsTrigger value="skeleton">Skeleton</TabsTrigger>
              </TabsList>
              <TabsContent value="optics">
                <RadioGroup
                  defaultValue="subtle"
                  options={[
                    { value: "subtle", label: "Subtle IOR 1.35" },
                    { value: "vivid", label: "Vivid IOR 1.48" },
                  ]}
                />
              </TabsContent>
              <TabsContent value="motion">
                <Accordion
                  defaultValue={["a1"]}
                  items={[
                    {
                      value: "a1",
                      title: "Spring Tactile Curve",
                      content: "cubic-bezier(0.22, 1, 0.36, 1) with reduced-motion safeguard.",
                    },
                  ]}
                />
              </TabsContent>
              <TabsContent value="skeleton">
                <div className="flex flex-col gap-2.5">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-12 w-full" rounded="lg" />
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Section 3: CommandPalette + Data Table + Metrics */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <CommandPalette
            items={[
              {
                id: "c1",
                label: "Install OpticalCard via CLI",
                description: "npx @prism-ui/cli add optical-card",
                shortcut: "⌘1",
                icon: <ZapIcon size={16} />,
                onSelect: () => setLastCmd("optical-card"),
              },
              {
                id: "c2",
                label: "Audit WCAG Glass Contrast",
                description: "Run prism-wcag-glass skill script",
                shortcut: "⌘2",
                icon: <TrendUpIcon size={16} />,
                onSelect: () => setLastCmd("wcag-audit"),
              },
              {
                id: "c3",
                label: "Start Stdio MCP Server",
                description: "npx @prism-ui/cli mcp",
                shortcut: "⌘M",
                onSelect: () => setLastCmd("mcp-server"),
              },
            ]}
          />
          {lastCmd ? (
            <Badge variant="accent" className="w-fit">
              Executed: {lastCmd}
            </Badge>
          ) : null}
        </div>

        <div className="flex flex-col gap-4 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <StatMetric
              label="Registry Items"
              value="51"
              delta="+100% typed"
              icon={<ZapIcon size={17} />}
            />
            <StatMetric
              label="Bundle Overhead"
              value="0 assets"
              delta="Web Audio Synth"
              deltaTone="info"
              icon={<TrendUpIcon size={17} />}
            />
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Material</TableHead>
                <TableHead>Blur</TableHead>
                <TableHead>Optics</TableHead>
                <TableHead>WCAG AA</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                ["liquid-glass", "24px", "Chromatic Rim + IOR 1.48", "Pass"],
                ["acrylic", "28px", "Micro-Noise Diffusion", "Pass"],
                ["ceramic", "10px", "Warm Glazed Elevation", "Pass"],
                ["anodized", "14px", "Anisotropic Conic Sheen", "Pass"],
                ["obsidian", "20px", "Razor 1px Hairline", "Pass"],
              ].map(([mat, blur, optics, wcag]) => (
                <TableRow key={mat}>
                  <TableCell className="prism-mono font-semibold text-[var(--prism-fg)]">
                    {mat}
                  </TableCell>
                  <TableCell className="prism-mono">{blur}</TableCell>
                  <TableCell>{optics}</TableCell>
                  <TableCell>
                    <Badge variant="success">{wcag}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Pricing Matrix Block */}
      <PricingGlassMatrix
        tiers={[
          {
            id: "oss",
            name: locale === "vi" ? "Mã nguồn mở" : "Open Source",
            price: "$0",
            period: "/ forever",
            description:
              locale === "vi"
                ? "Toàn bộ 48+ component, 5 chất liệu quang học, CLI & MCP server theo giấy phép MIT."
                : "All 48+ components, 5 optical materials, CLI, and stdio MCP server under MIT license.",
            badge: "MIT",
            ctaLabel: locale === "vi" ? "Cài ngay" : "Install Now",
            features: [
              "5 Materials × Light/Dark",
              "Dual npm + shadcn Registry",
              "Built-in Stdio MCP Server",
            ],
          },
          {
            id: "studio",
            name: "Optical Studio",
            price: "$29",
            period: "/ seat",
            description:
              locale === "vi"
                ? "Mẫu thiết kế cho nhóm sản phẩm cần hệ thống ánh sáng đồng nhất đa thương hiệu."
                : "Reference pricing matrix block showcasing specular elevation and featured contrast.",
            badge: locale === "vi" ? "Khuyên dùng" : "Recommended",
            featured: true,
            ctaLabel: locale === "vi" ? "Dùng thử Studio" : "Try Studio Preset",
            features: [
              "Custom IOR & Caustic Tokens",
              "Bilingual EN/VI Templates",
              "Playwright Visual QA Suite",
            ],
          },
          {
            id: "enterprise",
            name: "Architectural",
            price: "Custom",
            description:
              locale === "vi"
                ? "Tích hợp thiết kế riêng cho phần mềm máy trạm, fintech và hệ sinh thái AI."
                : "Bespoke optical design engineering for workstation, fintech, and AI ecosystems.",
            ctaLabel: locale === "vi" ? "Liên hệ" : "Contact Team",
            features: [
              "Private Registry Hosting",
              "WCAG AAA Audit Sign-off",
              "Dedicated Design Systems",
            ],
          },
        ]}
      />

      {/* Searchable 52 Geometric Icon Pack */}
      <OpticalCard className="flex flex-col gap-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="prism-display text-xl font-semibold text-[var(--prism-fg)]">
              {t.components.iconsTitle}
            </h2>
            <p className="text-xs text-[var(--prism-muted)]">
              import {"{ PrismLogoIcon, ApertureIcon }"} from &quot;prism-ui/icons&quot;
            </p>
          </div>
          <div className="w-full sm:w-64">
            <Input
              value={iconQuery}
              onChange={(e) => setIconQuery(e.target.value)}
              placeholder={t.components.searchPlaceholder}
              leadingIcon={<SearchIcon size={15} />}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10">
          {filteredIcons.map((name) => {
            const Icon = PRISM_ICONS[name];
            return (
              <div
                key={name}
                title={name}
                className="prism-inset flex flex-col items-center justify-center gap-2 rounded-xl p-3 text-center transition-colors hover:border-[var(--prism-border-strong)]"
              >
                <Icon size={20} className="text-[var(--prism-fg)]" />
                <span className="prism-mono w-full truncate text-[10px] text-[var(--prism-muted)]">
                  {name.replace(/Icon$/, "")}
                </span>
              </div>
            );
          })}
        </div>
      </OpticalCard>
    </div>
  );
}
