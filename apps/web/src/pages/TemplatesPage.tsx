import * as React from "react";
import {
  AiPromptConsole,
  AmbientWeatherGlass,
  ApertureIcon,
  Avatar,
  Badge,
  Button,
  CeramicToggle,
  CpuIcon,
  FanIcon,
  FloatingCommandOrb,
  GlassMetricStrip,
  HomeIcon,
  LampIcon,
  LiquidProgressBar,
  LockIcon,
  OpticalCard,
  OpticalMediaPlayer,
  ShieldIcon,
  SmartDeviceTile,
  SparklesIcon,
  SpatialDock,
  SpatialNotificationStack,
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
  TactileDialControl,
  TerminalIcon,
  ThermometerIcon,
  WalletIcon,
} from "prism-ui";
import { COPY, type Locale } from "../i18n/translations";

interface TemplatesPageProps {
  locale: Locale;
}

export function TemplatesPage({ locale }: TemplatesPageProps) {
  const t = COPY[locale];

  // Smart Home state
  const [cabinTemp, setCabinTemp] = React.useState(22);
  const [devices, setDevices] = React.useState({
    atelierLamp: true,
    airPurifier: true,
    ceramicHeater: false,
    smartLock: true,
  });

  // Fintech state
  const [cardFrozen, setCardFrozen] = React.useState(false);

  // Spatial AI state
  const [aiDock, setAiDock] = React.useState("copilot");

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 pt-8 pb-20">
      <div className="flex flex-col gap-2">
        <Badge variant="accent" className="w-fit">
          3 FULL-APP COMMERCIAL TEMPLATES
        </Badge>
        <h1 className="prism-display text-3xl font-bold text-[var(--prism-fg)] sm:text-4xl">
          {t.templates.title}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[var(--prism-fg-secondary)]">
          {t.templates.subtitle}
        </p>
      </div>

      <Tabs defaultValue="ai">
        <TabsList>
          <TabsTrigger value="ai">{t.templates.tabAi}</TabsTrigger>
          <TabsTrigger value="fintech">{t.templates.tabFintech}</TabsTrigger>
          <TabsTrigger value="smarthome">{t.templates.tabSmartHome}</TabsTrigger>
        </TabsList>

        {/* Template 1: Spatial AI Workspace */}
        <TabsContent value="ai" className="flex flex-col gap-5 pt-2">
          <div className="grid gap-5 lg:grid-cols-12">
            <OpticalCard className="flex flex-col justify-between gap-6 lg:col-span-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar alt="Prism Lead" status="online" />
                  <div>
                    <p className="text-sm font-semibold text-[var(--prism-fg)]">
                      Spatial Studio
                    </p>
                    <p className="text-xs text-[var(--prism-muted)]">
                      {locale === "vi" ? "Phiên làm việc quang học" : "Active Optical Session"}
                    </p>
                  </div>
                </div>
                <Badge variant="success" dot>
                  Live
                </Badge>
              </div>

              <div className="flex justify-center py-2">
                <FloatingCommandOrb
                  size="lg"
                  state="listening"
                  label={locale === "vi" ? "Trợ lý Quang học" : "Optical Copilot"}
                  sublabel="128k Context · 14ms TTFT"
                />
              </div>

              <div className="flex flex-col gap-3">
                <LiquidProgressBar
                  value={42}
                  label={locale === "vi" ? "Bộ nhớ ngữ cảnh" : "Context Window"}
                  caption="54k / 128k"
                  tone="spectrum"
                />
                <LiquidProgressBar
                  value={96}
                  label={locale === "vi" ? "Độ chính xác trích dẫn" : "Grounding Confidence"}
                  tone="success"
                />
              </div>
            </OpticalCard>

            <div className="lg:col-span-5">
              <AiPromptConsole
                title="Prism Spatial Copilot"
                modelLabel="Optical-4.5"
                suggestions={
                  locale === "vi"
                    ? [
                        "Tạo dashboard kính lỏng",
                        "Kiểm tra tương phản WCAG",
                        "Cấu hình MCP Server",
                      ]
                    : [
                        "Draft liquid-glass dashboard",
                        "Verify WCAG contrast floor",
                        "Generate MCP config",
                      ]
                }
              />
            </div>

            <div className="lg:col-span-3">
              <SpatialNotificationStack
                title={locale === "vi" ? "Hoạt động Agent" : "Agent Activity"}
                items={[
                  {
                    id: "t1",
                    app: "Registry",
                    title: "101 items synced",
                    message: "shadcn JSON + llms.txt ready",
                    time: "1m",
                    tone: "accent",
                  },
                  {
                    id: "t2",
                    app: "Visual QA",
                    title: "10/10 scenes verified",
                    message: "5 materials × Light & Dark",
                    time: "4m",
                    tone: "success",
                  },
                  {
                    id: "t3",
                    app: "Light Rig",
                    title: "60fps rAF throttle",
                    message: "Auto-pauses on hidden tabs",
                    time: "9m",
                    tone: "info",
                  },
                ]}
              />
            </div>
          </div>

          <div className="flex justify-center">
            <SpatialDock
              activeId={aiDock}
              onSelect={setAiDock}
              items={[
                { id: "copilot", label: "Copilot", icon: <SparklesIcon size={18} /> },
                { id: "optics", label: "Optics", icon: <ApertureIcon size={18} /> },
                { id: "terminal", label: "CLI", icon: <TerminalIcon size={18} /> },
                { id: "compute", label: "Compute", icon: <CpuIcon size={18} /> },
              ]}
            />
          </div>
        </TabsContent>

        {/* Template 2: Fintech & Wealth Glass Dashboard */}
        <TabsContent value="fintech" className="flex flex-col gap-5 pt-2">
          <GlassMetricStrip
            items={[
              {
                id: "nw",
                label: locale === "vi" ? "Tổng Tài sản Ròng" : "Total Net Wealth",
                value: "$2,480,920",
                delta: "+12.4%",
                positive: true,
                sparkline: [32, 38, 36, 44, 49, 53, 62, 68],
              },
              {
                id: "yield",
                label: locale === "vi" ? "Lợi suất Trái phiếu" : "Treasury Yield",
                value: "5.18% APY",
                delta: "+0.24%",
                positive: true,
                sparkline: [42, 44, 45, 45, 47, 48, 50, 52],
              },
              {
                id: "cash",
                label: locale === "vi" ? "Thanh khoản Ngay" : "Liquid Reserve",
                value: "$418,200",
                delta: "+$18.5k",
                positive: true,
                sparkline: [50, 48, 52, 55, 54, 59, 61, 64],
              },
              {
                id: "risk",
                label: locale === "vi" ? "Độ biến động 30N" : "30D Volatility",
                value: "6.4%",
                delta: "-1.1%",
                positive: false,
                sparkline: [64, 58, 55, 50, 46, 44, 40, 38],
              },
            ]}
          />

          <div className="grid gap-5 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{locale === "vi" ? "Tài sản" : "Asset"}</TableHead>
                    <TableHead>{locale === "vi" ? "Tỷ trọng" : "Allocation"}</TableHead>
                    <TableHead>{locale === "vi" ? "Giá trị" : "Valuation"}</TableHead>
                    <TableHead>{locale === "vi" ? "24h" : "24h"}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    ["US Treasury T-Bills", "42%", "$1,041,986", "+0.18%", true],
                    ["Global Tech Index", "34%", "$843,512", "+2.42%", true],
                    ["Architectural Real Estate", "15%", "$372,138", "+0.65%", true],
                    ["Multi-Currency Cash", "9%", "$223,284", "+0.04%", true],
                  ].map(([name, alloc, val, change]) => (
                    <TableRow key={String(name)}>
                      <TableCell className="font-semibold text-[var(--prism-fg)]">
                        {name}
                      </TableCell>
                      <TableCell className="prism-mono">{alloc}</TableCell>
                      <TableCell className="prism-mono font-semibold text-[var(--prism-fg)]">
                        {val}
                      </TableCell>
                      <TableCell>
                        <Badge variant="success">{change}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <OpticalCard tilt className="flex flex-col justify-between gap-5 lg:col-span-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <WalletIcon size={18} className="text-[var(--prism-accent)]" />
                  <span className="prism-display font-semibold text-[var(--prism-fg)]">
                    Prism Private Metal
                  </span>
                </div>
                <Badge variant={cardFrozen ? "warning" : "success"} dot>
                  {cardFrozen
                    ? locale === "vi"
                      ? "Tạm khóa"
                      : "Frozen"
                    : locale === "vi"
                      ? "Hoạt động"
                      : "Active"}
                </Badge>
              </div>

              <div className="prism-inset flex flex-col gap-2 rounded-2xl p-4">
                <span className="prism-mono text-xs text-[var(--prism-muted)]">
                  TITANIUM ANODIZED · **** 4829
                </span>
                <span className="prism-display prism-mono text-2xl font-semibold text-[var(--prism-fg)]">
                  $48,500 / mo
                </span>
                <LiquidProgressBar value={34} size="sm" tone="accent" />
              </div>

              <div className="flex flex-col gap-3">
                <CeramicToggle
                  checked={cardFrozen}
                  onCheckedChange={setCardFrozen}
                  label={locale === "vi" ? "Khóa thẻ tức thì" : "Instant Card Freeze"}
                  description={
                    locale === "vi"
                      ? "Tạm dừng mọi giao dịch trực tuyến"
                      : "Pause online & contactless spending"
                  }
                />
                <Button variant="primary" className="w-full">
                  <ShieldIcon size={15} />
                  <span>
                    {locale === "vi" ? "Chuyển khoản Ký quỹ" : "Initiate Wire Transfer"}
                  </span>
                </Button>
              </div>
            </OpticalCard>
          </div>
        </TabsContent>

        {/* Template 3: Modern Smart-Home & Media Control Center */}
        <TabsContent value="smarthome" className="grid gap-5 pt-2 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-4">
            <AmbientWeatherGlass
              location={locale === "vi" ? "Villa Thảo Điền · TP.HCM" : "Aoyama Residence · Tokyo"}
              condition={locale === "vi" ? "Trời Quang · Ẩm Dịu" : "Clear Evening · Calm"}
              temperature="24°"
            />
            <TactileDialControl
              label={locale === "vi" ? "Điều hòa Phòng khách" : "Living Room Climate"}
              value={cabinTemp}
              min={17}
              max={28}
              unit="°C"
              onChange={setCabinTemp}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-4">
            <SmartDeviceTile
              name={locale === "vi" ? "Đèn Gốm Atelier" : "Atelier Floor Lamp"}
              room={locale === "vi" ? "Phòng khách" : "Living Room"}
              statusText={devices.atelierLamp ? "2700K · 74%" : "Off"}
              metric={devices.atelierLamp ? "18W" : "0W"}
              icon={<LampIcon size={20} />}
              active={devices.atelierLamp}
              onToggle={(v) => setDevices((d) => ({ ...d, atelierLamp: v }))}
            />
            <SmartDeviceTile
              name={locale === "vi" ? "Lọc khí HEPA" : "HEPA Air Purifier"}
              room={locale === "vi" ? "Phòng ngủ" : "Studio Suite"}
              statusText={devices.airPurifier ? "AQI 12 · Quiet" : "Standby"}
              metric={devices.airPurifier ? "24 dB" : "—"}
              icon={<FanIcon size={20} />}
              active={devices.airPurifier}
              onToggle={(v) => setDevices((d) => ({ ...d, airPurifier: v }))}
            />
            <SmartDeviceTile
              name={locale === "vi" ? "Sưởi Sàn Gốm" : "Radiant Floor"}
              room={locale === "vi" ? "Phòng tắm" : "Spa Bath"}
              statusText={devices.ceramicHeater ? "26°C Warm" : "Eco Idle"}
              metric={devices.ceramicHeater ? "26°C" : "21°C"}
              icon={<ThermometerIcon size={20} />}
              active={devices.ceramicHeater}
              onToggle={(v) => setDevices((d) => ({ ...d, ceramicHeater: v }))}
            />
            <SmartDeviceTile
              name={locale === "vi" ? "Khóa An ninh Cửa" : "Entry Smart Lock"}
              room={locale === "vi" ? "Sảnh chính" : "Foyer"}
              statusText={devices.smartLock ? "Deadbolt Locked" : "Unlocked"}
              metric="FaceID"
              icon={<LockIcon size={20} />}
              active={devices.smartLock}
              onToggle={(v) => setDevices((d) => ({ ...d, smartLock: v }))}
            />
            <OpticalCard className="sm:col-span-2 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--prism-accent-soft)] text-[var(--prism-accent)]">
                  <HomeIcon size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[var(--prism-fg)]">
                    {locale === "vi" ? "Chế độ Buổi tối Yên tĩnh" : "Evening Serenity Scene"}
                  </p>
                  <p className="text-xs text-[var(--prism-muted)]">
                    {locale === "vi"
                      ? `Nhiệt độ mục tiêu ${cabinTemp}°C · 3 thiết bị đang bật`
                      : `Target climate ${cabinTemp}°C · Active optical ambiance`}
                  </p>
                </div>
              </div>
              <Badge variant="accent">Scene</Badge>
            </OpticalCard>
          </div>

          <div className="lg:col-span-4">
            <OpticalMediaPlayer
              trackTitle="Nocturne in Liquid Glass"
              artist="Sora Takahashi"
              album="Spatial Hi-Res · Dolby Atmos"
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
