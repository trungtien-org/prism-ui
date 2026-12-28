import * as React from "react";
import {
  AiPromptConsole,
  Badge,
  Button,
  CeramicToggle,
  CheckIcon,
  CommandPalette,
  CopyIcon,
  FloatingCommandOrb,
  LightRigControlBar,
  MaterialSwatchLab,
  OpticalCard,
  RefractionLens,
  SpatialNotificationStack,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  usePrism,
  type OrbState,
} from "prism-ui";
import { COPY, type Locale } from "../i18n/translations";

interface StudiosPageProps {
  locale: Locale;
}

const ORB_STATES: readonly OrbState[] = ["idle", "listening", "thinking", "speaking"];

export function StudiosPage({ locale }: StudiosPageProps) {
  const t = COPY[locale];
  const { theme, mode, lightMode, lightVector, refraction } = usePrism();
  const [orbState, setOrbState] = React.useState<OrbState>("thinking");
  const [bentoTilt, setBentoTilt] = React.useState(true);
  const [bentoChromatic, setBentoChromatic] = React.useState(true);
  const [bentoColumns, setBentoColumns] = React.useState<2 | 3>(3);
  const [copiedJsx, setCopiedJsx] = React.useState(false);

  const generatedBentoJsx = `<PrismProvider defaultTheme="${theme}" defaultMode="${mode}" defaultRefraction="${refraction}">
  <div className="grid gap-4 md:grid-cols-${bentoColumns}">
    <OpticalCard tilt={${bentoTilt}} chromatic={${bentoChromatic}}>
      <h3>Optical Surface</h3>
    </OpticalCard>
  </div>
</PrismProvider>`;

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 pt-8 pb-20">
      <div className="flex flex-col gap-2">
        <Badge variant="accent" className="w-fit">
          3 SIGNATURE INTERACTIVE STUDIOS
        </Badge>
        <h1 className="prism-display text-3xl font-bold text-[var(--prism-fg)] sm:text-4xl">
          {t.studios.title}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[var(--prism-fg-secondary)]">
          {t.studios.subtitle}
        </p>
      </div>

      <Tabs defaultValue="light-lab">
        <TabsList>
          <TabsTrigger value="light-lab">{t.studios.tabLightLab}</TabsTrigger>
          <TabsTrigger value="ai-center">{t.studios.tabAiCenter}</TabsTrigger>
          <TabsTrigger value="bento-composer">{t.studios.tabBentoComposer}</TabsTrigger>
        </TabsList>

        {/* Studio 1: Optical Material & Light-Rig Lab */}
        <TabsContent value="light-lab" className="flex flex-col gap-6 pt-2">
          <LightRigControlBar locale={locale} />

          <div className="grid gap-5 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <RefractionLens
                title={
                  locale === "vi"
                    ? "Bàn thử nghiệm Khúc xạ Kính Lỏng"
                    : "Liquid Glass Refraction Bench"
                }
                subtitle={
                  locale === "vi"
                    ? "Thay đổi góc chiếu sáng & chế độ khúc xạ bên trên để xem bề mặt phản hồi tức thì."
                    : "Adjust specular angle and refraction intensity above to inspect optical edge physics live."
                }
              />
            </div>

            <OpticalCard className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div>
                <span className="prism-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--prism-accent)]">
                  LIVE TELEMETRY
                </span>
                <h3 className="prism-display mt-1 text-lg font-semibold text-[var(--prism-fg)]">
                  {locale === "vi" ? "Biến CSS Nguồn sáng" : "Active Light Rig CSS Variables"}
                </h3>
              </div>

              <pre className="prism-inset prism-mono overflow-x-auto rounded-xl p-4 text-xs leading-relaxed text-[var(--prism-fg)]">
{`[data-prism-theme="${theme}"]
[data-prism-mode="${mode}"]
[data-prism-refraction="${refraction}"]

--prism-light-mode: ${lightMode};
--prism-light-x: ${lightVector.x}%;
--prism-light-y: ${lightVector.y}%;
--prism-light-angle: ${lightVector.angle}deg;
--prism-light-intensity: ${lightVector.intensity};`}
              </pre>
            </OpticalCard>
          </div>

          <MaterialSwatchLab locale={locale} />
        </TabsContent>

        {/* Studio 2: Spatial AI Companion & Command Center */}
        <TabsContent value="ai-center" className="grid gap-5 pt-2 lg:grid-cols-12">
          <OpticalCard className="flex flex-col items-center justify-between gap-6 lg:col-span-4">
            <div className="text-center">
              <Badge variant="accent" dot>
                {orbState.toUpperCase()}
              </Badge>
              <h3 className="prism-display mt-2 text-lg font-semibold text-[var(--prism-fg)]">
                FloatingCommandOrb
              </h3>
              <p className="mt-1 text-xs text-[var(--prism-muted)]">
                {locale === "vi"
                  ? "Chuyển trạng thái trợ lý quang học theo ngữ cảnh hội thoại."
                  : "Switch optical AI companion state in real time."}
              </p>
            </div>

            <FloatingCommandOrb
              size="lg"
              state={orbState}
              onActivate={() =>
                setOrbState(
                  ORB_STATES[(ORB_STATES.indexOf(orbState) + 1) % ORB_STATES.length],
                )
              }
            />

            <div className="grid w-full grid-cols-2 gap-2">
              {ORB_STATES.map((st) => (
                <Button
                  key={st}
                  size="sm"
                  variant={orbState === st ? "primary" : "glass"}
                  onClick={() => setOrbState(st)}
                >
                  {st}
                </Button>
              ))}
            </div>
          </OpticalCard>

          <div className="lg:col-span-5">
            <AiPromptConsole
              title={
                locale === "vi"
                  ? "Trung tâm Điều phối AI Quang học"
                  : "Spatial AI Command Console"
              }
              onSend={(prompt) => {
                setOrbState("speaking");
                return locale === "vi"
                  ? `Đã tổng hợp bố cục "${prompt}" cho vật liệu ${theme} (${mode}) với tương phản WCAG AA.`
                  : `Synthesized "${prompt}" for ${theme} (${mode}) with verified WCAG AA contrast floor.`;
              }}
            />
          </div>

          <div className="flex flex-col gap-5 lg:col-span-3">
            <SpatialNotificationStack
              title={locale === "vi" ? "Luồng Tín hiệu" : "Agent Telemetry"}
              items={[
                {
                  id: "n1",
                  app: "MCP Server",
                  title: "8 Optical Tools Online",
                  message: "Ready on stdio JSON-RPC 2.0",
                  time: "now",
                  tone: "success",
                },
                {
                  id: "n2",
                  app: "WCAG Guard",
                  title: "Contrast Floor Locked",
                  message: "All glass overlays >= 4.5:1",
                  time: "2m",
                  tone: "accent",
                },
              ]}
            />
            <CommandPalette
              placeholder="Quick AI actions..."
              items={[
                {
                  id: "ai1",
                  label: "Set Orb -> Listening",
                  shortcut: "L",
                  onSelect: () => setOrbState("listening"),
                },
                {
                  id: "ai2",
                  label: "Set Orb -> Thinking",
                  shortcut: "T",
                  onSelect: () => setOrbState("thinking"),
                },
              ]}
            />
          </div>
        </TabsContent>

        {/* Studio 3: Bento Surface Composer */}
        <TabsContent value="bento-composer" className="flex flex-col gap-6 pt-2">
          <OpticalCard className="flex flex-wrap items-center justify-between gap-5">
            <div className="flex flex-wrap items-center gap-6">
              <CeramicToggle
                checked={bentoTilt}
                onCheckedChange={setBentoTilt}
                label={locale === "vi" ? "Nghiêng 3D vi mô" : "3D Micro-Tilt"}
              />
              <CeramicToggle
                checked={bentoChromatic}
                onCheckedChange={setBentoChromatic}
                label={locale === "vi" ? "Viền tán sắc" : "Chromatic Rim"}
              />
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant={bentoColumns === 2 ? "primary" : "glass"}
                  onClick={() => setBentoColumns(2)}
                >
                  2 Cols
                </Button>
                <Button
                  size="sm"
                  variant={bentoColumns === 3 ? "primary" : "glass"}
                  onClick={() => setBentoColumns(3)}
                >
                  3 Cols
                </Button>
              </div>
            </div>

            <Button
              size="sm"
              variant="soft"
              onClick={() => {
                void navigator.clipboard?.writeText(generatedBentoJsx);
                setCopiedJsx(true);
                window.setTimeout(() => setCopiedJsx(false), 1600);
              }}
            >
              {copiedJsx ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
              <span>{copiedJsx ? "JSX Copied" : "Copy React JSX"}</span>
            </Button>
          </OpticalCard>

          <div
            className={`grid gap-4 ${
              bentoColumns === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
            }`}
          >
            {[
              {
                tag: "SURFACE 01",
                title: locale === "vi" ? "Kính Khúc Xạ Chủ Đạo" : "Primary Optical Panel",
                body:
                  locale === "vi"
                    ? "Di chuột qua bề mặt để quan sát ánh sáng specular và độ nghiêng quang học."
                    : "Move your cursor across this tile to feel local specular lighting and optional 3D tilt.",
              },
              {
                tag: "SURFACE 02",
                title: locale === "vi" ? "Độ Sâu Đa Tầng" : "Multi-Tier Depth",
                body:
                  locale === "vi"
                    ? "Đổ bóng tiếp xúc kết hợp viền đỉnh sáng 1px giữ chữ sắc nét trên mọi nền."
                    : "Contact shadow paired with 1px inset top rim keeps typography razor sharp.",
              },
              {
                tag: "SURFACE 03",
                title: locale === "vi" ? "Sẵn Sàng Thương Mại" : "Production Ready",
                body:
                  locale === "vi"
                    ? "Chép mã JSX bên dưới hoặc cài trực tiếp qua @prism-ui/cli."
                    : "Copy the generated JSX below or install directly via @prism-ui/cli.",
              },
            ].map((card) => (
              <OpticalCard
                key={card.tag}
                tilt={bentoTilt}
                chromatic={bentoChromatic}
                className="flex flex-col gap-2"
              >
                <span className="prism-mono text-[11px] font-semibold text-[var(--prism-accent)]">
                  {card.tag}
                </span>
                <h3 className="prism-display text-lg font-semibold text-[var(--prism-fg)]">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--prism-fg-secondary)]">
                  {card.body}
                </p>
              </OpticalCard>
            ))}
          </div>

          <pre className="prism-surface prism-mono overflow-x-auto rounded-2xl p-5 text-xs leading-relaxed text-[var(--prism-fg)]">
            {generatedBentoJsx}
          </pre>
        </TabsContent>
      </Tabs>
    </div>
  );
}
