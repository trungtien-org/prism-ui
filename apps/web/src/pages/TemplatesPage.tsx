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
  Dialog,
  FanIcon,
  FloatingCommandOrb,
  GlassMetricStrip,
  HomeIcon,
  Input,
  LampIcon,
  LiquidProgressBar,
  LockIcon,
  OpticalCard,
  OpticalMediaPlayer,
  OpticalMeter,
  OpticalSparkline,
  ShieldIcon,
  SmartDeviceTile,
  SparklesIcon,
  SpatialDock,
  SpatialNotificationStack,
  StatusDot,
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
} from "@trungtien-org/prism-ui";
import { COPY, type Locale } from "../i18n/translations";

interface TemplatesPageProps {
  locale: Locale;
}

export function TemplatesPage({ locale }: TemplatesPageProps) {
  const t = COPY[locale];

  const [cabinTemp, setCabinTemp] = React.useState(22);
  const [devices, setDevices] = React.useState({
    atelierLamp: true,
    airPurifier: true,
    ceramicHeater: false,
    smartLock: true,
  });

  const [cardFrozen, setCardFrozen] = React.useState(false);
  const [reserveBalance, setReserveBalance] = React.useState(418200);
  const [transferOpen, setTransferOpen] = React.useState(false);
  const [transferAmount, setTransferAmount] = React.useState("5000");
  const [transferError, setTransferError] = React.useState("");
  const [transferNote, setTransferNote] = React.useState("");
  const [aiDock, setAiDock] = React.useState("copilot");

  const handleSimulateTransfer = () => {
    const num = Number(transferAmount);
    if (!Number.isFinite(num) || num <= 0) {
      setTransferError(locale === "vi" ? "Nhập số tiền lớn hơn 0." : "Enter an amount greater than 0.");
      return;
    }
    if (num > reserveBalance) {
      setTransferError(locale === "vi" ? "Vượt quá số dư mẫu hiện có." : "Exceeds local demo reserve.");
      return;
    }
    setReserveBalance((bal) => bal - num);
    setTransferError("");
    setTransferNote(
      locale === "vi"
        ? `Mô phỏng cục bộ: đã chuyển $${num.toLocaleString("en-US")} (không giao dịch thật).`
        : `Local demo only: simulated -$${num.toLocaleString("en-US")} transfer (no real payment).`,
    );
    setTransferOpen(false);
  };

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 pt-8 pb-20">
      <div className="flex flex-col gap-2">
        <p className="prism-mono text-xs font-medium text-[var(--prism-muted)]">
          {locale === "vi"
            ? "3 không gian ứng dụng thực tế"
            : "3 interactive application workspaces"}
        </p>
        <h1 className="prism-display text-3xl font-bold leading-[1.22] text-[var(--prism-fg)] sm:text-4xl">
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
                      {locale === "vi" ? "Không gian Studio" : "Spatial Studio"}
                    </p>
                    <p className="text-xs text-[var(--prism-muted)]">
                      {locale === "vi" ? "Phiên làm việc quang học" : "Active Optical Session"}
                    </p>
                  </div>
                </div>
                <StatusDot
                  status="online"
                  label={locale === "vi" ? "Trực tuyến" : "Live"}
                />
              </div>

              <div className="flex justify-center py-2">
                <FloatingCommandOrb
                  size="lg"
                  state="listening"
                  label={locale === "vi" ? "Trợ lý Quang học" : "Optical Copilot"}
                  sublabel={locale === "vi" ? "Ngữ cảnh 128k · 14ms" : "128k Context · 14ms TTFT"}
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
                title={locale === "vi" ? "Trợ lý Điều phối Prism" : "Prism Spatial Copilot"}
                modelLabel="Optical-4.5"
                placeholder={
                  locale === "vi" ? "Nhập yêu cầu cho Prism AI…" : "Ask Prism AI…"
                }
                suggestions={
                  locale === "vi"
                    ? [
                        "Tạo bảng điều khiển kính lỏng",
                        "Kiểm tra tương phản WCAG",
                        "Cấu hình máy chủ MCP",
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
                    title: locale === "vi" ? "Đã đồng bộ 113 mục" : "113 items synced",
                    message: locale === "vi" ? "shadcn JSON + llms.txt sẵn sàng" : "shadcn JSON + llms.txt ready",
                    time: "1m",
                    tone: "accent",
                  },
                  {
                    id: "t2",
                    app: "Visual QA",
                    title: locale === "vi" ? "Đạt 10/10 cảnh quay" : "10/10 scenes verified",
                    message: locale === "vi" ? "5 chất liệu × Sáng & Tối" : "5 materials × Light & Dark",
                    time: "4m",
                    tone: "success",
                  },
                  {
                    id: "t3",
                    app: "Light Rig",
                    title: locale === "vi" ? "Tối ưu rAF 60fps" : "60fps rAF throttle",
                    message: locale === "vi" ? "Tự nghỉ khi ẩn tab" : "Auto-pauses on hidden tabs",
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
                { id: "copilot", label: locale === "vi" ? "Trợ lý" : "Copilot", icon: <SparklesIcon size={18} /> },
                { id: "optics", label: locale === "vi" ? "Quang học" : "Optics", icon: <ApertureIcon size={18} /> },
                { id: "terminal", label: "CLI", icon: <TerminalIcon size={18} /> },
                { id: "compute", label: locale === "vi" ? "Tính toán" : "Compute", icon: <CpuIcon size={18} /> },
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
                label: locale === "vi" ? "Thanh khoản Ngay (Mẫu)" : "Liquid Reserve (Demo)",
                value: `$${reserveBalance.toLocaleString("en-US")}`,
                delta: reserveBalance === 418200 ? "+$18.5k" : "Demo updated",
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
                    <TableHead className="text-right">{locale === "vi" ? "Tỷ trọng" : "Allocation"}</TableHead>
                    <TableHead className="text-right">{locale === "vi" ? "Giá trị" : "Valuation"}</TableHead>
                    <TableHead className="text-right">24h</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    [locale === "vi" ? "Trái phiếu Kho bạc Mỹ" : "US Treasury T-Bills", "42%", "$1,041,986", "+0.18%"],
                    [locale === "vi" ? "Chỉ số Công nghệ Toàn cầu" : "Global Tech Index", "34%", "$843,512", "+2.42%"],
                    [locale === "vi" ? "Bất động sản Kiến trúc" : "Architectural Real Estate", "15%", "$372,138", "+0.65%"],
                    [locale === "vi" ? "Tiền mặt Đa ngoại tệ" : "Multi-Currency Cash", "9%", "$223,284", "+0.04%"],
                  ].map(([name, alloc, val, change]) => (
                    <TableRow key={String(name)}>
                      <TableCell className="font-semibold text-[var(--prism-fg)]">
                        {name}
                      </TableCell>
                      <TableCell className="prism-mono text-right tabular-nums">{alloc}</TableCell>
                      <TableCell className="prism-mono text-right font-semibold tabular-nums text-[var(--prism-fg)]">
                        {val}
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge variant="success" className="tabular-nums">{change}</Badge>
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

              <div className="prism-well flex flex-col gap-3 rounded-2xl p-4">
                <span className="prism-mono text-xs text-[var(--prism-muted)]">
                  TITANIUM ANODIZED · **** 4829
                </span>
                <span className="prism-display prism-mono text-2xl font-semibold tabular-nums text-[var(--prism-fg)]">
                  $48,500 / {locale === "vi" ? "tháng" : "mo"}
                </span>
                <OpticalMeter
                  value={34}
                  label={locale === "vi" ? "Hạn mức chi tiêu" : "Monthly spend"}
                  size="sm"
                />
                <OpticalSparkline
                  data={[12, 18, 16, 22, 27, 29, 34]}
                  width={220}
                  height={36}
                  tone="success"
                  valueFormatter={(v) => `$${v}k`}
                />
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
                <Dialog
                  open={transferOpen}
                  onOpenChange={(next) => {
                    setTransferOpen(next);
                    if (next) setTransferError("");
                  }}
                  title={locale === "vi" ? "Mô phỏng chuyển khoản (Demo)" : "Simulate Transfer (Demo)"}
                  description={
                    locale === "vi"
                      ? "Dữ liệu mẫu cục bộ, không kết nối ngân hàng hay gửi giao dịch thật."
                      : "Local sample state only — never sends real payment requests."
                  }
                  trigger={
                    <Button variant="primary" className="w-full" disabled={cardFrozen}>
                      <ShieldIcon size={15} />
                      <span>
                        {cardFrozen
                          ? locale === "vi"
                            ? "Thẻ đang tạm khóa"
                            : "Card Frozen"
                          : locale === "vi"
                            ? "Mô phỏng Chuyển khoản (Demo)"
                            : "Simulate Transfer (Demo)"}
                      </span>
                    </Button>
                  }
                  footer={
                    <>
                      <Button variant="outline" size="sm" onClick={() => setTransferOpen(false)}>
                        {locale === "vi" ? "Hủy" : "Cancel"}
                      </Button>
                      <Button variant="primary" size="sm" onClick={handleSimulateTransfer}>
                        {locale === "vi" ? "Xác nhận mẫu" : "Confirm Demo"}
                      </Button>
                    </>
                  }
                >
                  <div className="flex flex-col gap-3">
                    <Input
                      type="number"
                      value={transferAmount}
                      onChange={(e) => setTransferAmount(e.target.value)}
                      placeholder="5000"
                    />
                    {transferError ? (
                      <p className="text-xs font-medium text-[var(--prism-danger)]">{transferError}</p>
                    ) : null}
                    <p className="text-xs text-[var(--prism-muted)]">
                      {locale === "vi"
                        ? `Số dư mẫu khả dụng: $${reserveBalance.toLocaleString("en-US")}`
                        : `Available local demo reserve: $${reserveBalance.toLocaleString("en-US")}`}
                    </p>
                  </div>
                </Dialog>
                {transferNote ? (
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--prism-muted)]">
                    <span>{transferNote}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setReserveBalance(418200);
                        setTransferNote("");
                      }}
                      className="prism-focus-ring shrink-0 cursor-pointer underline hover:text-[var(--prism-fg)]"
                    >
                      {locale === "vi" ? "Đặt lại" : "Reset"}
                    </button>
                  </div>
                ) : null}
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
              statusText={devices.atelierLamp ? "2700K · 74%" : locale === "vi" ? "Đã tắt" : "Off"}
              metric={devices.atelierLamp ? "18W" : "0W"}
              icon={<LampIcon size={20} />}
              active={devices.atelierLamp}
              onToggle={(v) => setDevices((d) => ({ ...d, atelierLamp: v }))}
            />
            <SmartDeviceTile
              name={locale === "vi" ? "Lọc khí HEPA" : "HEPA Air Purifier"}
              room={locale === "vi" ? "Phòng ngủ" : "Studio Suite"}
              statusText={
                devices.airPurifier
                  ? locale === "vi"
                    ? "AQI 12 · Êm dịu"
                    : "AQI 12 · Quiet"
                  : locale === "vi"
                    ? "Chế độ chờ"
                    : "Standby"
              }
              metric={devices.airPurifier ? "24 dB" : "—"}
              icon={<FanIcon size={20} />}
              active={devices.airPurifier}
              onToggle={(v) => setDevices((d) => ({ ...d, airPurifier: v }))}
            />
            <SmartDeviceTile
              name={locale === "vi" ? "Sưởi Sàn Gốm" : "Radiant Floor"}
              room={locale === "vi" ? "Phòng tắm" : "Spa Bath"}
              statusText={
                devices.ceramicHeater
                  ? locale === "vi"
                    ? "26°C Ấm"
                    : "26°C Warm"
                  : locale === "vi"
                    ? "Tiết kiệm"
                    : "Eco Idle"
              }
              metric={devices.ceramicHeater ? "26°C" : "21°C"}
              icon={<ThermometerIcon size={20} />}
              active={devices.ceramicHeater}
              onToggle={(v) => setDevices((d) => ({ ...d, ceramicHeater: v }))}
            />
            <SmartDeviceTile
              name={locale === "vi" ? "Khóa An ninh Cửa" : "Entry Smart Lock"}
              room={locale === "vi" ? "Sảnh chính" : "Foyer"}
              statusText={
                devices.smartLock
                  ? locale === "vi"
                    ? "Đã chốt an toàn"
                    : "Deadbolt Locked"
                  : locale === "vi"
                    ? "Đang mở"
                    : "Unlocked"
              }
              metric="FaceID"
              icon={<LockIcon size={20} />}
              active={devices.smartLock}
              onToggle={(v) => setDevices((d) => ({ ...d, smartLock: v }))}
            />
            <OpticalCard className="flex items-center justify-between gap-4 sm:col-span-2">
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
              <Badge variant="accent">{locale === "vi" ? "Ngữ cảnh" : "Scene"}</Badge>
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
