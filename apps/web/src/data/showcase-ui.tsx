import * as React from "react";
import {
  Accordion,
  ActionButton,
  AdaptiveSurface,
  Alert,
  AlertDialog,
  AnimatedNumber,
  AnnouncementBar,
  Avatar,
  AvatarGroup,
  Badge,
  Breadcrumb,
  Button,
  Calendar,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Carousel,
  CeramicToggle,
  Checkbox,
  CodeBlock,
  Collapsible,
  Combobox,
  CommandPalette,
  ContextMenu,
  CopyField,
  Countdown,
  DatePicker,
  DepthSlider,
  Dialog,
  Drawer,
  DropdownMenu,
  EmptyState,
  FileDropzone,
  FormField,
  HoldButton,
  HoverCard,
  IconButton,
  InlineEdit,
  Input,
  InputGroup,
  JsonInspector,
  Kbd,
  Label,
  LiquidProgressBar,
  MaterialPicker,
  NumberInput,
  NumberStepper,
  OpticalCallout,
  OpticalMeter,
  OpticalSegmentedControl,
  OpticalSparkline,
  OtpInput,
  PRISM_ICONS,
  PRISM_ICON_NAMES,
  PRISM_THEMES,
  Pagination,
  PasswordInput,
  Popover,
  PrismProvider,
  PrismRating,
  Progress,
  RadioGroup,
  Resizable,
  ScrollArea,
  SearchIcon,
  SearchInput,
  SecretField,
  Select,
  Separator,
  Sheet,
  Skeleton,
  SlideToConfirm,
  Slider,
  SparklesIcon,
  Spinner,
  StatMetric,
  StatusDot,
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
  TagInput,
  Textarea,
  Toast,
  ToggleGroup,
  Tooltip,
  TrendUpIcon,
  ZapIcon,
  usePrism,
} from "@trungtien-org/prism-ui";
import type { ShowcaseItem } from "./showcase-types";
import { copyTextSafely } from "../lib/clipboard";

function ActionButtonDemo({ locale }: { locale: "en" | "vi" }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <ActionButton
        onAction={() => new Promise((resolve) => window.setTimeout(resolve, 750))}
        loadingLabel={locale === "vi" ? "Đang hiệu chuẩn..." : "Calibrating..."}
        successLabel={locale === "vi" ? "Đã đồng bộ" : "Synced"}
      >
        {locale === "vi" ? "Đồng bộ Token Quang học" : "Sync Optical Tokens"}
      </ActionButton>
      <ActionButton
        status="success"
        successLabel={locale === "vi" ? "Đạt chuẩn AA" : "Verified AA"}
      >
        {locale === "vi" ? "Đã kiểm định" : "Verified"}
      </ActionButton>
    </div>
  );
}

function HoldButtonDemo({ locale }: { locale: "en" | "vi" }) {
  const [count, setCount] = React.useState(0);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <HoldButton
        durationMs={900}
        confirmedLabel={locale === "vi" ? "Đã triển khai" : "Confirmed"}
        onConfirm={() => setCount((c) => c + 1)}
      >
        {locale === "vi" ? "Giữ để Triển khai" : "Hold to Deploy"}
      </HoldButton>
      <HoldButton
        tone="danger"
        durationMs={900}
        confirmedLabel={locale === "vi" ? "Đã xóa" : "Purged"}
      >
        {locale === "vi" ? "Giữ để Đặt lại" : "Hold to Reset"}
      </HoldButton>
      {count > 0 ? (
        <Badge variant="success">
          {locale === "vi" ? `Đã kích hoạt ×${count}` : `Triggered ×${count}`}
        </Badge>
      ) : null}
    </div>
  );
}

function AnimatedNumberDemo() {
  const [val, setVal] = React.useState(24890);
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-col">
        <span className="text-[11px] text-[var(--prism-muted)]">Optical Revenue</span>
        <AnimatedNumber
          value={val}
          prefix="$"
          className="text-2xl font-bold text-[var(--prism-fg)]"
        />
      </div>
      <div className="flex gap-2">
        <Button size="xs" variant="glass" onClick={() => setVal((v) => v + 1250)}>
          +$1,250
        </Button>
        <Button size="xs" variant="soft" onClick={() => setVal(Math.max(0, val - 900))}>
          -$900
        </Button>
      </div>
    </div>
  );
}

function SliderDemo() {
  const [val, setVal] = React.useState(72);
  return <Slider label="Refraction Index" value={val} onValueChange={setVal} valueSuffix="%" />;
}

function SelectDemo() {
  const [val, setVal] = React.useState("liquid-glass");
  return (
    <Select
      ariaLabel="Choose material"
      value={val}
      onValueChange={setVal}
      options={PRISM_THEMES.map((m) => ({ value: m.id, label: m.name }))}
    />
  );
}

function PaginationDemo() {
  const [page, setPage] = React.useState(2);
  return <Pagination page={page} totalPages={5} onPageChange={setPage} />;
}

function ToastDemo() {
  const [open, setOpen] = React.useState(true);
  return open ? (
    <Toast
      tone="success"
      title="Specular Rim Calibrated"
      description="60fps rAF light angle active across all surfaces."
      onDismiss={() => setOpen(false)}
    />
  ) : (
    <Button size="sm" variant="soft" onClick={() => setOpen(true)}>
      Show Toast Again
    </Button>
  );
}

function IconsPreviewDemo() {
  const [q, setQ] = React.useState("");
  const list = React.useMemo(() => {
    const clean = q.trim().toLowerCase();
    const filtered = clean
      ? PRISM_ICON_NAMES.filter((n) => n.toLowerCase().includes(clean))
      : PRISM_ICON_NAMES;
    return filtered;
  }, [q]);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge variant="accent">{list.length} / {PRISM_ICON_NAMES.length} icons</Badge>
        <div className="w-56">
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter 76 icons..."
            leadingIcon={<SearchIcon size={14} />}
          />
        </div>
      </div>
      <div className="grid max-h-60 grid-cols-4 gap-2 overflow-y-auto pr-1 sm:grid-cols-8 md:grid-cols-10">
        {list.map((name) => {
          const Icon = PRISM_ICONS[name];
          return (
            <div
              key={name}
              title={name}
              className="prism-surface flex flex-col items-center justify-center gap-1.5 rounded-xl p-2 text-center"
            >
              <Icon size={17} className="text-[var(--prism-fg)]" />
              <span className="prism-mono w-full truncate text-[11px] text-[var(--prism-muted)]">
                {name.replace(/Icon$/, "")}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SecretFieldDemo() {
  const [secret, setSecret] = React.useState("prism_live_9f8a4c2e1b7d6031a8f4e2c9");
  return (
    <SecretField
      label="MCP Registry Token"
      value={secret}
      onRegenerate={() =>
        setSecret(`prism_live_${Math.random().toString(16).slice(2, 18)}${Date.now().toString(16).slice(-6)}`)
      }
    />
  );
}

function ContextMenuDemo() {
  const { theme, mode, setLightVector } = usePrism();
  const [specularOn, setSpecularOn] = React.useState(true);
  const [copyNote, setCopyNote] = React.useState("");

  const copyCss = async () => {
    const css = `[data-prism-theme="${theme}"][data-prism-mode="${mode}"]`;
    const ok = await copyTextSafely(css);
    setCopyNote(ok ? `Copied: ${css}` : "Copy failed — clipboard unavailable");
  };

  return (
    <ContextMenu
      items={[
        { id: "copy", label: "Copy Token Selector", shortcut: "⌘C", onSelect: () => { void copyCss(); } },
        {
          id: "rim",
          label: specularOn ? "Disable Specular Rim" : "Enable Specular Rim",
          checked: specularOn,
          onSelect: () => setSpecularOn((v) => !v),
        },
        {
          id: "reset",
          label: "Reset Light Angle (135°)",
          separatorBefore: true,
          onSelect: () => setLightVector({ x: 26, y: 26, angle: 135 }),
        },
      ]}
    >
      <div
        data-specular-enabled={String(specularOn)}
        className={`prism-surface flex h-24 w-full flex-col items-center justify-center gap-1 rounded-2xl border-dashed text-center ${
          specularOn ? "prism-specular-card" : ""
        }`}
      >
        <span className="text-xs font-semibold text-[var(--prism-fg)]">
          Right-Click Optical Surface · Rim: {specularOn ? "ON" : "OFF"}
        </span>
        {copyNote ? (
          <span className="prism-mono text-[11px] text-[var(--prism-accent)]">{copyNote}</span>
        ) : null}
      </div>
    </ContextMenu>
  );
}

export const SHOWCASE_BASE_ITEMS: readonly ShowcaseItem[] = [
  {
    slug: "prism-styles",
    group: "base",
    category: "Foundation",
    categoryVi: "Nền tảng",
    title: "Prism Styles & 5 Materials",
    titleVi: "Hệ Token & 5 Chất liệu",
    description: "Core --prism-* optical tokens, specular rim primitives, and 5 Light/Dark material stylesheets.",
    descriptionVi: "Bộ biến CSS --prism-*, lớp specular rim và 5 chủ đề vật lý Sáng/Tối.",
    span: "full",
    code: `import "./styles/prism/index.css";\n\n<div className="prism-surface prism-specular-card rounded-2xl p-5">Optical Surface</div>`,
    renderDemo: () => (
      <div className="grid gap-2.5 sm:grid-cols-5">
        {PRISM_THEMES.map((mat) => (
          <PrismProvider key={mat.id} target="self" defaultTheme={mat.id} defaultMode="dark">
            <div className="prism-canvas rounded-2xl p-2.5">
              <div className="prism-surface prism-specular-card rounded-xl p-3 text-center">
                <span
                  className="mx-auto mb-1.5 block h-3 w-3 rounded-full"
                  style={{ background: mat.accentDark }}
                />
                <p className="text-xs font-semibold text-[var(--prism-fg)]">{mat.name}</p>
                <p className="prism-mono text-[11px] text-[var(--prism-muted)]">{mat.id}</p>
              </div>
            </div>
          </PrismProvider>
        ))}
      </div>
    ),
  },
  {
    slug: "prism-provider",
    group: "base",
    category: "Foundation",
    categoryVi: "Nền tảng",
    title: "PrismProvider & Light Rig",
    titleVi: "PrismProvider & Nguồn sáng",
    description: "Global or scoped (target='self') provider for material themes, pointer Light Rig, SVG refraction, and Web Audio cues.",
    descriptionVi: "Provider toàn cục hoặc cô lập (target='self') điều khiển vật liệu, nguồn sáng 60fps và âm thanh gốm/kính.",
    code: `<PrismProvider defaultTheme="liquid-glass" defaultMode="dark" defaultLightMode="pointer">\n  <App />\n</PrismProvider>`,
    renderDemo: (locale) => <PrismProviderDemo locale={locale} />,
  },
  {
    slug: "prism-icons",
    group: "base",
    category: "Foundation",
    categoryVi: "Nền tảng",
    title: "Prism Geometric Icons (76)",
    titleVi: "Bộ Icon Hình học (76)",
    description: "76 sleek fine-stroke (1.65) geometric SVG icons with searchable PRISM_ICONS map and tree-shakeable exports.",
    descriptionVi: "76 biểu tượng SVG hình học nét mảnh (1.65) sắc nét hỗ trợ lọc trực tiếp và tree-shaking.",
    span: "full",
    code: `import { PrismLogoIcon, ApertureIcon, SparklesIcon } from "@/components/ui/prism/PrismIcon";\n\n<ApertureIcon size={20} />`,
    renderDemo: () => <IconsPreviewDemo />,
  },
];

export const SHOWCASE_UI_ITEMS: readonly ShowcaseItem[] = [
  // Actions & Triggers
  {
    slug: "button",
    group: "ui",
    category: "Actions",
    categoryVi: "Hành động",
    title: "Button",
    titleVi: "Button",
    description: "Optical tactile button across primary, glass, soft, outline, ghost, and danger variants.",
    descriptionVi: "Nút bấm phản hồi xúc giác với 6 biến thể quang học và âm gõ gốm/kính.",
    code: `<Button variant="primary">Primary</Button>\n<Button variant="glass">Glass</Button>`,
    renderDemo: (locale) => <ButtonVariantsDemo locale={locale} />,
  },
  {
    slug: "icon-button",
    group: "ui",
    category: "Actions",
    categoryVi: "Hành động",
    title: "IconButton",
    titleVi: "IconButton",
    description: "Circular and rounded optical icon button with accessible aria-label support.",
    descriptionVi: "Nút biểu tượng tròn/bo góc chất liệu kính hỗ trợ chuẩn tiếp cận.",
    code: `<IconButton aria-label="Sparkles" variant="glass"><SparklesIcon size={16} /></IconButton>`,
    renderDemo: (locale) => <IconButtonDemo locale={locale} />,
  },
  {
    slug: "action-button",
    group: "ui",
    category: "Actions",
    categoryVi: "Hành động",
    title: "ActionButton",
    titleVi: "ActionButton",
    description: "Stateful async button animating through idle → loading → success/error → idle.",
    descriptionVi: "Nút hành động bất đồng bộ chuyển mượt qua idle → loading → success/error.",
    code: `<ActionButton onAction={async () => await sync()} successLabel="Synced">Sync</ActionButton>`,
    renderDemo: (locale) => <ActionButtonDemo locale={locale} />,
  },
  {
    slug: "hold-button",
    group: "ui",
    category: "Actions",
    categoryVi: "Hành động",
    title: "HoldButton",
    titleVi: "HoldButton",
    description: "Press-and-hold optical confirmation button filling smoothly with luminous energy.",
    descriptionVi: "Nút nhấn-giữ làm đầy bằng ánh sáng/chất lỏng quang học trước khi xác nhận.",
    code: `<HoldButton durationMs={1000} onConfirm={() => deploy()}>Hold to Deploy</HoldButton>`,
    renderDemo: (locale) => <HoldButtonDemo locale={locale} />,
  },
  {
    slug: "toggle-group",
    group: "ui",
    category: "Actions",
    categoryVi: "Hành động",
    title: "ToggleGroup",
    titleVi: "ToggleGroup",
    description: "Segmented optical pill group supporting single or multi-selection.",
    descriptionVi: "Nhóm nút chuyển đổi phân đoạn kính nổi hỗ trợ chọn đơn hoặc đa chọn.",
    code: `<ToggleGroup items={[{ value: "glass", label: "Glass" }, { value: "ceramic", label: "Ceramic" }]} />`,
    renderDemo: () => (
      <ToggleGroup
        defaultValue="glass"
        items={[
          { value: "glass", label: "Glass" },
          { value: "ceramic", label: "Ceramic" },
          { value: "obsidian", label: "Obsidian" },
        ]}
      />
    ),
  },

  // Inputs & Forms
  {
    slug: "input",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Biểu mẫu",
    title: "Input",
    titleVi: "Input",
    description: "Recessed optical input field with leading icon slot and specular focus ring.",
    descriptionVi: "Ô nhập liệu lõm quang học kèm biểu tượng đầu dòng và vòng sáng focus.",
    code: `<Input placeholder="Search surfaces..." leadingIcon={<SearchIcon size={15} />} />`,
    renderDemo: () => (
      <Input placeholder="Search optical tokens..." leadingIcon={<SearchIcon size={15} />} />
    ),
  },
  {
    slug: "textarea",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Biểu mẫu",
    title: "Textarea",
    titleVi: "Textarea",
    description: "Multi-line recessed glass textarea with crisp Vietnamese diacritic line-height.",
    descriptionVi: "Ô văn bản nhiều dòng chất liệu kính giữ độ thoáng dấu tiếng Việt.",
    code: `<Textarea rows={2} placeholder="Write optical notes..." />`,
    renderDemo: () => (
      <Textarea rows={2} placeholder="Ghi chú thiết kế kính lỏng quang học phản sáng..." />
    ),
  },
  {
    slug: "label",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Biểu mẫu",
    title: "Label",
    titleVi: "Label",
    description: "Accessible form label with required indicator and optional hint copy.",
    descriptionVi: "Nhãn biểu mẫu chuẩn tiếp cận hỗ trợ dấu bắt buộc và chú thích phụ.",
    code: `<Label htmlFor="email" required hint="Work only">Email Address</Label>`,
    renderDemo: () => (
      <div className="flex flex-col gap-2">
        <Label htmlFor="demo-lbl" required hint="Work only">Studio Email</Label>
        <Input id="demo-lbl" placeholder="team@prism.dev" />
      </div>
    ),
  },
  {
    slug: "form-field",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Biểu mẫu",
    title: "FormField & Specialized Inputs",
    titleVi: "FormField & Bộ Nhập Chuyên Dụng",
    description: "Accessible FormField wrapper plus PasswordInput, SearchInput, and stepper NumberInput.",
    descriptionVi: "Khung FormField kèm PasswordInput, SearchInput và bộ đếm NumberInput.",
    code: `<FormField label="Password" required><PasswordInput defaultValue="prism2026" /></FormField>`,
    renderDemo: (locale) => <FormFieldValidationDemo locale={locale} />,
  },
  {
    slug: "input-group",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Biểu mẫu",
    title: "InputGroup",
    titleVi: "InputGroup",
    description: "Unified optical input frame combining prefix, suffix, and embedded action button.",
    descriptionVi: "Khung nhập hợp nhất ghép tiền tố, hậu tố đơn vị và nút hành động.",
    code: `<InputGroup prefix="https://" suffix=".prism.dev" defaultValue="studio" />`,
    renderDemo: (locale) => <InputGroupDemo locale={locale} />,
  },
  {
    slug: "otp-input",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Biểu mẫu",
    title: "OtpInput",
    titleVi: "OtpInput",
    description: "6-slot optical glass verification code tiles with paste distribution and arrow navigation.",
    descriptionVi: "6 viên kính nhập mã xác thực OTP hỗ trợ dán tự động và phím mũi tên.",
    code: `<OtpInput length={6} defaultValue="482" />`,
    renderDemo: () => (
      <div className="flex justify-center">
        <OtpInput length={6} defaultValue="4829" />
      </div>
    ),
  },
  {
    slug: "secret-field",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Biểu mẫu",
    title: "SecretField",
    titleVi: "SecretField",
    description: "Masked/revealed API key inspector with one-click copy and regenerate trigger.",
    descriptionVi: "Ô hiển thị API key ẩn/hiện tức thì kèm nút chép nhanh và tái tạo mã.",
    code: `<SecretField label="API Key" value="prism_live_9f8a4c2e..." />`,
    renderDemo: () => <SecretFieldDemo />,
  },
  {
    slug: "tag-input",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Biểu mẫu",
    title: "TagInput",
    titleVi: "TagInput",
    description: "Interactive optical chip input with Enter/comma creation and Backspace removal.",
    descriptionVi: "Ô nhập thẻ kính tương tác thêm bằng Enter/dấu phẩy và xóa bằng Backspace.",
    code: `<TagInput defaultValue={["liquid-glass", "ceramic", "wcag-aa"]} />`,
    renderDemo: () => <TagInput defaultValue={["liquid-glass", "ceramic", "wcag-aa"]} />,
  },
  {
    slug: "select",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Biểu mẫu",
    title: "Select",
    titleVi: "Select",
    description: "Accessible optical select dropdown powered by @base-ui/react/select.",
    descriptionVi: "Trình chọn danh sách kính mờ xây dựng trên @base-ui/react/select.",
    code: `<Select options={[{ value: "liquid-glass", label: "Liquid Glass" }]} />`,
    renderDemo: () => <SelectDemo />,
  },
  {
    slug: "combobox",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Biểu mẫu",
    title: "Combobox",
    titleVi: "Combobox",
    description: "Searchable single or multi-select optical combobox with removable chips.",
    descriptionVi: "Bộ chọn có tìm kiếm hỗ trợ chọn nhiều với thẻ chip kính tháo nhanh.",
    code: `<Combobox multiple defaultValue={["liquid-glass"]} options={options} />`,
    renderDemo: () => (
      <Combobox
        multiple
        defaultValue={["liquid-glass", "ceramic"]}
        options={PRISM_THEMES.map((m) => ({
          value: m.id,
          label: m.name,
          description: m.tagline,
        }))}
      />
    ),
  },
  {
    slug: "calendar",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Biểu mẫu",
    title: "Calendar",
    titleVi: "Calendar",
    description: "Interactive month calendar in liquid glass and ceramic with event indicators and EN/VI localization.",
    descriptionVi: "Lịch tháng kính lỏng / gốm mịn hỗ trợ chọn ngày, chấm sự kiện và bản địa hóa EN/VI.",
    code: `<Calendar locale="en" mode="single" />`,
    renderDemo: (locale) => (
      <div className="flex justify-center">
        <Calendar locale={locale} />
      </div>
    ),
  },
  {
    slug: "date-picker",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Biểu mẫu",
    title: "DatePicker",
    titleVi: "DatePicker",
    description: "Recessed trigger + floating optical calendar popover with Today shortcut and clear button.",
    descriptionVi: "Bộ chọn ngày kính mờ kèm phím tắt Hôm nay và nút xóa nhanh.",
    code: `<DatePicker locale="en" />`,
    renderDemo: (locale) => <DatePicker locale={locale} defaultValue={new Date()} />,
  },
  {
    slug: "switch",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Biểu mẫu",
    title: "Switch",
    titleVi: "Switch",
    description: "Accessible optical toggle switch powered by @base-ui/react/switch.",
    descriptionVi: "Công tắc gạt quang học chuẩn tiếp cận trên @base-ui/react/switch.",
    code: `<Switch defaultChecked label="Pointer Light Rig" />`,
    renderDemo: () => (
      <div className="flex flex-wrap gap-5">
        <Switch defaultChecked label="Pointer Light Rig" />
        <Switch label="Acoustic Feedback" />
      </div>
    ),
  },
  {
    slug: "ceramic-toggle",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Biểu mẫu",
    title: "CeramicToggle",
    titleVi: "CeramicToggle",
    description: "Tactile Japanese ceramic rocker switch with recessed glazing and subtle click acoustic.",
    descriptionVi: "Công tắc bập bênh gốm men lì Nhật Bản có độ nổi xúc giác và âm gõ nhẹ.",
    code: `<CeramicToggle defaultChecked label="Glazed Rocker" />`,
    renderDemo: () => (
      <CeramicToggle
        defaultChecked
        label="Ceramic Rocker Switch"
        description="Tactile sculpted detent"
      />
    ),
  },
  {
    slug: "checkbox",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Biểu mẫu",
    title: "Checkbox",
    titleVi: "Checkbox",
    description: "Accessible optical checkbox built on @base-ui/react/checkbox.",
    descriptionVi: "Hộp kiểm quang học chuẩn tiếp cận trên @base-ui/react/checkbox.",
    code: `<Checkbox defaultChecked label="Enforce WCAG AA contrast floor" />`,
    renderDemo: () => (
      <div className="flex flex-col gap-2.5">
        <Checkbox defaultChecked label="Enforce WCAG AA contrast floor" />
        <Checkbox label="Enable SVG displacement refraction" />
      </div>
    ),
  },
  {
    slug: "radio-group",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Biểu mẫu",
    title: "RadioGroup",
    titleVi: "RadioGroup",
    description: "Accessible single-choice optical radio group powered by @base-ui/react.",
    descriptionVi: "Nhóm chọn đơn chuẩn tiếp cận trên @base-ui/react.",
    code: `<RadioGroup defaultValue="subtle" options={[{ value: "subtle", label: "Subtle" }]} />`,
    renderDemo: () => (
      <RadioGroup
        defaultValue="subtle"
        options={[
          { value: "off", label: "Refraction Off" },
          { value: "subtle", label: "Subtle IOR 1.35" },
          { value: "vivid", label: "Vivid IOR 1.48" },
        ]}
      />
    ),
  },
  {
    slug: "slider",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Biểu mẫu",
    title: "Slider",
    titleVi: "Slider",
    description: "Smooth tactile range slider with specular thumb and live tabular readout.",
    descriptionVi: "Thanh trượt mượt với núm cầm phản sáng và hiển thị số tabular.",
    code: `<Slider label="Refraction Index" value={72} onValueChange={setVal} valueSuffix="%" />`,
    renderDemo: () => <SliderDemo />,
  },
  {
    slug: "file-dropzone",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Biểu mẫu",
    title: "FileDropzone",
    titleVi: "FileDropzone",
    description: "Drag-and-drop optical upload zone with glowing specular border on drag-over and file queue.",
    descriptionVi: "Vùng kéo thả tệp phát sáng viền specular khi kéo qua kèm danh sách quản lý tệp.",
    code: `<FileDropzone accept=".svg,.png,.json" maxSizeMb={20} />`,
    renderDemo: () => (
      <FileDropzone
        initialFiles={[
          { id: "f1", name: "liquid-glass-tokens.json", size: 4820, type: "application/json", progress: 100 },
        ]}
      />
    ),
  },

  // Overlays & Menus
  {
    slug: "dialog",
    group: "ui",
    category: "Overlays & Menus",
    categoryVi: "Lớp phủ & Menu",
    title: "Dialog",
    titleVi: "Dialog",
    description: "Floating modal dialog with frosted backdrop blur and specular chamfered edge.",
    descriptionVi: "Hộp thoại nổi với lớp nền làm mờ và viền phản sáng specular.",
    code: `<Dialog title="Optical Calibration" trigger={<Button>Open</Button>}>...</Dialog>`,
    renderDemo: (locale) => <DialogDemo locale={locale} />,
  },
  {
    slug: "alert-dialog",
    group: "ui",
    category: "Overlays & Menus",
    categoryVi: "Lớp phủ & Menu",
    title: "AlertDialog",
    titleVi: "AlertDialog",
    description: "Modal confirmation dialog with 4 semantic tones (default, info, warning, danger).",
    descriptionVi: "Hộp thoại xác nhận hành động quan trọng với 4 sắc thái ngữ nghĩa.",
    code: `<AlertDialog tone="danger" title="Reset Light Rig?" description="Restores default tokens." trigger={<Button variant="danger">Reset</Button>} />`,
    renderDemo: (locale) => <AlertDialogDemo locale={locale} />,
  },
  {
    slug: "sheet",
    group: "ui",
    category: "Overlays & Menus",
    categoryVi: "Lớp phủ & Menu",
    title: "Sheet",
    titleVi: "Sheet",
    description: "Slide-over translucent side panel built on @base-ui/react/dialog.",
    descriptionVi: "Bảng trượt ngang chất liệu kính mờ xây dựng trên @base-ui/react.",
    code: `<Sheet title="Inspector" trigger={<Button>Open Sheet</Button>}>Content</Sheet>`,
    renderDemo: () => (
      <Sheet
        title="Material Inspector"
        description="Side translucent overlay panel"
        trigger={<Button variant="glass" size="sm">Open Glass Sheet</Button>}
      >
        <p className="leading-relaxed">
          Every sheet automatically syncs with the active material theme and pointer light angle.
        </p>
      </Sheet>
    ),
  },
  {
    slug: "drawer",
    group: "ui",
    category: "Overlays & Menus",
    categoryVi: "Lớp phủ & Menu",
    title: "Drawer",
    titleVi: "Drawer",
    description: "Bottom or right slide-in frosted glass drawer with grip handle and backdrop blur.",
    descriptionVi: "Ngăn kéo kính trượt cạnh dưới hoặc phải kèm tay cầm và làm mờ nền.",
    code: `<Drawer side="bottom" title="Quick Actions" trigger={<Button>Open Drawer</Button>}>...</Drawer>`,
    renderDemo: () => (
      <div className="flex flex-wrap gap-2">
        <Drawer
          side="bottom"
          title="Optical Surface Drawer"
          description="Bottom frosted glass panel with tactile handle."
          trigger={<Button variant="primary" size="sm">Bottom Drawer</Button>}
        >
          <p className="leading-relaxed">
            Ideal for mobile sheets, quick inspectors, and contextual controls across all 5 materials.
          </p>
        </Drawer>
        <Drawer
          side="right"
          title="Side Drawer"
          description="Right-edge translucent inspector."
          trigger={<Button variant="glass" size="sm">Right Drawer</Button>}
        >
          <p className="leading-relaxed">Press Escape or click outside to close cleanly.</p>
        </Drawer>
      </div>
    ),
  },
  {
    slug: "popover",
    group: "ui",
    category: "Overlays & Menus",
    categoryVi: "Lớp phủ & Menu",
    title: "Popover",
    titleVi: "Popover",
    description: "Anchored optical popover panel powered by @base-ui/react/popover.",
    descriptionVi: "Khung nổi neo vị trí chính xác xây dựng trên @base-ui/react/popover.",
    code: `<Popover trigger={<Button>Popover</Button>}>Details</Popover>`,
    renderDemo: () => (
      <Popover trigger={<Button variant="soft" size="sm">Open Popover</Button>}>
        <p className="font-semibold text-[var(--prism-fg)]">Specular Popover</p>
        <p className="mt-1 text-xs text-[var(--prism-muted)]">
          Anchored cleanly with dynamic chamfered border highlight.
        </p>
      </Popover>
    ),
  },
  {
    slug: "hover-card",
    group: "ui",
    category: "Overlays & Menus",
    categoryVi: "Lớp phủ & Menu",
    title: "HoverCard",
    titleVi: "HoverCard",
    description: "Floating specular preview card revealed smoothly on pointer hover or focus.",
    descriptionVi: "Thẻ xem trước phản sáng hiển thị mượt khi di chuột hoặc focus bàn phím.",
    code: `<HoverCard trigger={<Badge variant="accent">@trungtien-org/prism-ui</Badge>}>Preview</HoverCard>`,
    renderDemo: () => (
      <HoverCard
        trigger={
          <Badge variant="accent" dot>
            Hover @trungtien-org/prism-ui
          </Badge>
        }
      >
        <p className="text-xs font-semibold text-[var(--prism-fg)]">Prism Optics Engine</p>
        <p className="mt-1 text-xs text-[var(--prism-muted)]">
          101 typed registry items · 5 architectural materials · 60fps Light Rig.
        </p>
      </HoverCard>
    ),
  },
  {
    slug: "tooltip",
    group: "ui",
    category: "Overlays & Menus",
    categoryVi: "Lớp phủ & Menu",
    title: "Tooltip",
    titleVi: "Tooltip",
    description: "Compact frosted tooltip powered by @base-ui/react/tooltip.",
    descriptionVi: "Chú giải nhỏ gọn kính mờ xây dựng trên @base-ui/react/tooltip.",
    code: `<Tooltip content="60fps specular highlight"><Button>Hover me</Button></Tooltip>`,
    renderDemo: (locale) => <TooltipDemo locale={locale} />,
  },
  {
    slug: "dropdown-menu",
    group: "ui",
    category: "Overlays & Menus",
    categoryVi: "Lớp phủ & Menu",
    title: "DropdownMenu",
    titleVi: "DropdownMenu",
    description: "Keyboard-navigable optical dropdown menu with shortcuts and destructive items.",
    descriptionVi: "Trình đơn thả xuống hỗ trợ phím tắt, điều hướng bàn phím và mục cảnh báo.",
    code: `<DropdownMenu trigger={<Button>Actions</Button>} items={items} />`,
    renderDemo: (locale) => <DropdownMenuDemo locale={locale} />,
  },
  {
    slug: "context-menu",
    group: "ui",
    category: "Overlays & Menus",
    categoryVi: "Lớp phủ & Menu",
    title: "ContextMenu",
    titleVi: "ContextMenu",
    description: "Right-click frosted optical context menu with pointer anchoring and shortcuts.",
    descriptionVi: "Menu ngữ cảnh chuột phải kính mờ neo theo tọa độ con trỏ.",
    code: `<ContextMenu items={items}><div>Right-click here</div></ContextMenu>`,
    renderDemo: () => <ContextMenuDemo />,
  },
  {
    slug: "command-palette",
    group: "ui",
    category: "Overlays & Menus",
    categoryVi: "Lớp phủ & Menu",
    title: "CommandPalette",
    titleVi: "CommandPalette",
    description: "Raycast-inspired instant command filter palette with keyboard shortcuts.",
    descriptionVi: "Bảng lệnh tìm kiếm tức thì phong cách Raycast kèm phím tắt.",
    code: `<CommandPalette items={commands} />`,
    renderDemo: (locale) => <CommandPaletteDemo locale={locale} />,
  },

  // Navigation & Layout
  {
    slug: "card",
    group: "ui",
    category: "Navigation & Layout",
    categoryVi: "Bố cục & Điều hướng",
    title: "Card",
    titleVi: "Card",
    description: "Composable architectural surface card with header, title, description, and content slots.",
    descriptionVi: "Thẻ chứa vật liệu linh hoạt kèm các vùng header, tiêu đề, mô tả và nội dung.",
    code: `<Card><CardHeader><CardTitle>Surface</CardTitle></CardHeader><CardContent>...</CardContent></Card>`,
    renderDemo: () => (
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Architectural Card</CardTitle>
          <CardDescription>Adapts smoothly to all 5 physical materials.</CardDescription>
        </CardHeader>
        <CardContent className="text-xs text-[var(--prism-fg-secondary)]">
          Calibrated contrast floor and 1px hairline elevation.
        </CardContent>
      </Card>
    ),
  },
  {
    slug: "tabs",
    group: "ui",
    category: "Navigation & Layout",
    categoryVi: "Bố cục & Điều hướng",
    title: "Tabs",
    titleVi: "Tabs",
    description: "Accessible segmented optical tabs powered by @base-ui/react/tabs.",
    descriptionVi: "Thẻ chuyển nội dung phân đoạn xây dựng trên @base-ui/react/tabs.",
    code: `<Tabs defaultValue="optics"><TabsList><TabsTrigger value="optics">Optics</TabsTrigger></TabsList></Tabs>`,
    renderDemo: () => (
      <Tabs defaultValue="optics">
        <TabsList>
          <TabsTrigger value="optics">Optics</TabsTrigger>
          <TabsTrigger value="acoustics">Acoustics</TabsTrigger>
        </TabsList>
        <TabsContent value="optics" className="text-xs text-[var(--prism-fg-secondary)]">
          IOR 1.48 chamfered specular refraction active.
        </TabsContent>
        <TabsContent value="acoustics" className="text-xs text-[var(--prism-fg-secondary)]">
          Zero-asset Web Audio glass & ceramic synth cues.
        </TabsContent>
      </Tabs>
    ),
  },
  {
    slug: "accordion",
    group: "ui",
    category: "Navigation & Layout",
    categoryVi: "Bố cục & Điều hướng",
    title: "Accordion",
    titleVi: "Accordion",
    description: "Accessible collapsible sections powered by @base-ui/react/accordion.",
    descriptionVi: "Khối đóng mở nhiều mục chuẩn tiếp cận trên @base-ui/react/accordion.",
    code: `<Accordion items={[{ value: "1", title: "How Light Rig works?", content: "..." }]} />`,
    renderDemo: () => (
      <Accordion
        defaultValue={["a1"]}
        items={[
          {
            value: "a1",
            title: "How does Light Rig stay at 60fps?",
            content: "One single rAF-throttled listener updates CSS variables and pauses when document.hidden is true.",
          },
          {
            value: "a2",
            title: "Is pixel art used anywhere?",
            content: "Never — Prism UI is 100% smooth optical glass, ceramic, acrylic, anodized, and obsidian.",
          },
        ]}
      />
    ),
  },
  {
    slug: "collapsible",
    group: "ui",
    category: "Navigation & Layout",
    categoryVi: "Bố cục & Điều hướng",
    title: "Collapsible",
    titleVi: "Collapsible",
    description: "Single disclosure container powered by @base-ui/react/collapsible.",
    descriptionVi: "Khung ẩn/hiện nội dung đơn trên @base-ui/react/collapsible.",
    code: `<Collapsible title="Refraction Parameters" defaultOpen>Details...</Collapsible>`,
    renderDemo: () => (
      <Collapsible
        title="Optical Shader Parameters"
        subtitle="Click to toggle technical tokens"
        badge={<Badge variant="accent">IOR 1.48</Badge>}
      >
        Dispersion edge 1px masked gradient with prefers-reduced-transparency solid fallback.
      </Collapsible>
    ),
  },
  {
    slug: "breadcrumb",
    group: "ui",
    category: "Navigation & Layout",
    categoryVi: "Bố cục & Điều hướng",
    title: "Breadcrumb",
    titleVi: "Breadcrumb",
    description: "Semantic optical breadcrumb trail with minimal geometric chevrons.",
    descriptionVi: "Thanh dẫn đường ngữ nghĩa với biểu tượng mũi tên nét mảnh.",
    code: `<Breadcrumb items={[{ label: "Prism UI" }, { label: "Materials" }, { label: "Liquid Glass" }]} />`,
    renderDemo: () => (
      <Breadcrumb
        items={[
          { label: "Prism UI" },
          { label: "Materials" },
          { label: "Liquid Glass" },
        ]}
      />
    ),
  },
  {
    slug: "pagination",
    group: "ui",
    category: "Navigation & Layout",
    categoryVi: "Bố cục & Điều hướng",
    title: "Pagination",
    titleVi: "Pagination",
    description: "Optical page navigator with active specular pill and keyboard focus.",
    descriptionVi: "Thanh phân trang kính nổi với chỉ báo trang hiện tại.",
    code: `<Pagination page={page} totalPages={5} onPageChange={setPage} />`,
    renderDemo: () => <PaginationDemo />,
  },
  {
    slug: "separator",
    group: "ui",
    category: "Navigation & Layout",
    categoryVi: "Bố cục & Điều hướng",
    title: "Separator",
    titleVi: "Separator",
    description: "Razor 1px optical hairline divider for horizontal or vertical splits.",
    descriptionVi: "Đường kẻ phân cách hairline 1px ngang hoặc dọc.",
    code: `<Separator />`,
    renderDemo: () => (
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3 text-xs text-[var(--prism-fg)]">
          <span>Optics</span>
          <Separator orientation="vertical" className="h-4" />
          <span>Acoustics</span>
          <Separator orientation="vertical" className="h-4" />
          <span>WCAG AA</span>
        </div>
        <Separator />
      </div>
    ),
  },
  {
    slug: "scroll-area",
    group: "ui",
    category: "Navigation & Layout",
    categoryVi: "Bố cục & Điều hướng",
    title: "ScrollArea",
    titleVi: "ScrollArea",
    description: "Translucent scrollable container with subtle inset framing.",
    descriptionVi: "Vùng cuộn kính mờ gọn gàng với viền lõm tinh tế.",
    code: `<ScrollArea className="h-32">...</ScrollArea>`,
    renderDemo: () => (
      <ScrollArea className="h-28 p-3">
        <div className="flex flex-col gap-2 text-xs text-[var(--prism-fg-secondary)]">
          {PRISM_THEMES.map((m) => (
            <div key={m.id} className="flex items-center justify-between border-b border-[var(--prism-border)] pb-1.5 last:border-b-0">
              <span className="font-semibold text-[var(--prism-fg)]">{m.name}</span>
              <span className="prism-mono text-[11px] text-[var(--prism-muted)]">{m.id}</span>
            </div>
          ))}
        </div>
      </ScrollArea>
    ),
  },
  {
    slug: "carousel",
    group: "ui",
    category: "Navigation & Layout",
    categoryVi: "Bố cục & Điều hướng",
    title: "Carousel",
    titleVi: "Carousel",
    description: "Spatial optical card carousel with depth perspective, keyboard arrows, and dot indicators.",
    descriptionVi: "Trình chiếu thẻ không gian có chiều sâu, điều hướng phím mũi tên và chỉ báo phát sáng.",
    code: `<Carousel slides={slides} />`,
    renderDemo: () => (
      <Carousel
        slides={[
          {
            id: "s1",
            content: (
              <div className="prism-surface flex h-28 flex-col justify-center rounded-2xl p-5 text-center">
                <p className="prism-display text-sm font-bold text-[var(--prism-fg)]">Liquid Glass</p>
                <p className="text-xs text-[var(--prism-muted)]">visionOS chromatic specular rim</p>
              </div>
            ),
          },
          {
            id: "s2",
            content: (
              <div className="prism-surface flex h-28 flex-col justify-center rounded-2xl p-5 text-center">
                <p className="prism-display text-sm font-bold text-[var(--prism-fg)]">Japanese Ceramic</p>
                <p className="text-xs text-[var(--prism-muted)]">Warm matte glazed architectural relief</p>
              </div>
            ),
          },
          {
            id: "s3",
            content: (
              <div className="prism-surface flex h-28 flex-col justify-center rounded-2xl p-5 text-center">
                <p className="prism-display text-sm font-bold text-[var(--prism-fg)]">Smoked Obsidian</p>
                <p className="text-xs text-[var(--prism-muted)]">Precision hairline Linear workstation</p>
              </div>
            ),
          },
        ]}
      />
    ),
  },
  {
    slug: "resizable",
    group: "ui",
    category: "Navigation & Layout",
    categoryVi: "Bố cục & Điều hướng",
    title: "Resizable",
    titleVi: "Resizable",
    description: "Smooth pointer-draggable split-pane workspace with keyboard-accessible specular handle.",
    descriptionVi: "Khung chia không gian kéo mượt bằng con trỏ hoặc bàn phím với thanh chia phản sáng.",
    code: `<Resizable first={<div>Inspector</div>} second={<div>Canvas</div>} />`,
    renderDemo: () => (
      <Resizable
        className="h-32"
        defaultRatio={45}
        first={
          <div className="text-xs">
            <p className="font-semibold text-[var(--prism-fg)]">Tokens</p>
            <p className="mt-1 text-[var(--prism-muted)]">Drag the divider handle smoothly.</p>
          </div>
        }
        second={
          <div className="text-xs">
            <p className="font-semibold text-[var(--prism-fg)]">Live Surface</p>
            <p className="mt-1 text-[var(--prism-muted)]">Adapts fluidly to split ratios.</p>
          </div>
        }
      />
    ),
  },

  // Feedback & Data Display
  {
    slug: "badge",
    group: "ui",
    category: "Feedback & Data",
    categoryVi: "Phản hồi & Dữ liệu",
    title: "Badge",
    titleVi: "Badge",
    description: "Translucent status pill supporting glass, accent, success, warning, danger, and info tones.",
    descriptionVi: "Huy hiệu trạng thái kính mờ với 6 sắc thái ngữ nghĩa và chấm hoạt động.",
    code: `<Badge variant="accent" dot>Live Optics</Badge>`,
    renderDemo: () => (
      <div className="flex flex-wrap gap-2">
        <Badge variant="glass">Glass</Badge>
        <Badge variant="accent" dot>Active</Badge>
        <Badge variant="success" dot>WCAG AA</Badge>
        <Badge variant="warning">Vivid</Badge>
        <Badge variant="danger">Alert</Badge>
        <Badge variant="info">v2.0</Badge>
      </div>
    ),
  },
  {
    slug: "alert",
    group: "ui",
    category: "Feedback & Data",
    categoryVi: "Phản hồi & Dữ liệu",
    title: "Alert",
    titleVi: "Alert",
    description: "Inline semantic optical alert card with clear iconography and contrast.",
    descriptionVi: "Thông báo trạng thái nội tuyến chuẩn tương phản trên nền kính.",
    code: `<Alert tone="success" title="WCAG AA Verified" description="Contrast ratio >= 4.5:1." />`,
    renderDemo: () => (
      <Alert
        tone="success"
        title="WCAG AA Contrast Verified"
        description="All 5 architectural materials pass 4.5:1 legibility across Light & Dark."
      />
    ),
  },
  {
    slug: "announcement-bar",
    group: "ui",
    category: "Feedback & Data",
    categoryVi: "Phản hồi & Dữ liệu",
    title: "AnnouncementBar",
    titleVi: "AnnouncementBar",
    description: "Floating top glass announcement ribbon with ticking countdown, CTA button, and dismiss.",
    descriptionVi: "Thanh thông báo kính nổi trên cùng kèm đồng hồ đếm ngược, nút CTA và nút đóng.",
    span: "full",
    code: `<AnnouncementBar badge="v2.0" message="Prism UI v2.0 ships 101 live optical items." countdownSeconds={7200} ctaLabel="Explore" />`,
    renderDemo: () => (
      <AnnouncementBar
        badge="v2.0 LIVE"
        message="Prism UI v2.0 ships 101 optical glass & ceramic items with 100% live web demos."
        countdownSeconds={5420}
        ctaLabel="View Registry"
      />
    ),
  },
  {
    slug: "toast",
    group: "ui",
    category: "Feedback & Data",
    categoryVi: "Phản hồi & Dữ liệu",
    title: "Toast",
    titleVi: "Toast",
    description: "Floating frosted notification toast with semantic tone and dismiss button.",
    descriptionVi: "Thông báo nổi kính mờ có sắc thái ngữ nghĩa và nút đóng.",
    code: `<Toast tone="success" title="Synced" description="Light Rig active." />`,
    renderDemo: () => <ToastDemo />,
  },
  {
    slug: "progress",
    group: "ui",
    category: "Feedback & Data",
    categoryVi: "Phản hồi & Dữ liệu",
    title: "Progress",
    titleVi: "Progress",
    description: "Accessible optical progress track with optional label and tabular percentage.",
    descriptionVi: "Thanh tiến độ chuẩn tiếp cận kèm nhãn và hiển thị phần trăm.",
    code: `<Progress value={74} label="Registry Sync" showValue />`,
    renderDemo: () => <Progress value={74} label="Registry Build" showValue />,
  },
  {
    slug: "liquid-progress-bar",
    group: "ui",
    category: "Feedback & Data",
    categoryVi: "Phản hồi & Dữ liệu",
    title: "LiquidProgressBar",
    titleVi: "LiquidProgressBar",
    description: "Luminous gradient liquid progress capsule with specular highlight.",
    descriptionVi: "Thanh tiến độ chất lỏng quang học phát sáng với điểm phản xạ specular.",
    code: `<LiquidProgressBar value={86} label="Refraction Pipeline" tone="spectrum" />`,
    renderDemo: () => <LiquidProgressBar value={86} label="Refraction Pipeline" tone="spectrum" />,
  },
  {
    slug: "spinner",
    group: "ui",
    category: "Feedback & Data",
    categoryVi: "Phản hồi & Dữ liệu",
    title: "Spinner",
    titleVi: "Spinner",
    description: "Optical loading spinner in ring, orbit, and pulse-dots variants.",
    descriptionVi: "Biểu tượng tải quang học với 3 kiểu vòng kính, quỹ đạo và chấm sáng.",
    code: `<Spinner variant="orbit" size="md" />`,
    renderDemo: () => (
      <div className="flex items-center justify-around py-2">
        <Spinner variant="ring" size="md" />
        <Spinner variant="orbit" size="lg" />
        <Spinner variant="dots" size="md" />
      </div>
    ),
  },
  {
    slug: "skeleton",
    group: "ui",
    category: "Feedback & Data",
    categoryVi: "Phản hồi & Dữ liệu",
    title: "Skeleton",
    titleVi: "Skeleton",
    description: "Soft specular shimmer loading placeholder respecting reduced motion.",
    descriptionVi: "Khung chờ lấp lánh nhẹ hỗ trợ tắt chuyển động khi bật reduced-motion.",
    code: `<Skeleton className="h-4 w-3/4" />`,
    renderDemo: () => (
      <div className="flex flex-col gap-2.5">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-10 w-full" rounded="lg" />
      </div>
    ),
  },
  {
    slug: "animated-number",
    group: "ui",
    category: "Feedback & Data",
    categoryVi: "Phản hồi & Dữ liệu",
    title: "AnimatedNumber",
    titleVi: "AnimatedNumber",
    description: "Smooth rAF-interpolated tabular-nums counter with locale formatting.",
    descriptionVi: "Con số chuyển động mượt tabular-nums hỗ trợ định dạng tiền tệ/phần trăm.",
    code: `<AnimatedNumber value={24890} prefix="$" />`,
    renderDemo: () => <AnimatedNumberDemo />,
  },
  {
    slug: "countdown",
    group: "ui",
    category: "Feedback & Data",
    categoryVi: "Phản hồi & Dữ liệu",
    title: "Countdown",
    titleVi: "Countdown",
    description: "4-tile optical glass and ceramic countdown timer ticking live.",
    descriptionVi: "Đồng hồ đếm ngược 4 viên kính/gốm chạy thời gian thực.",
    code: `<Countdown initialSeconds={94210} compact />`,
    renderDemo: () => (
      <div className="flex justify-center">
        <Countdown initialSeconds={94210} compact />
      </div>
    ),
  },
  {
    slug: "avatar",
    group: "ui",
    category: "Feedback & Data",
    categoryVi: "Phản hồi & Dữ liệu",
    title: "Avatar",
    titleVi: "Avatar",
    description: "Glass-rimmed user avatar with initials fallback and presence status dot.",
    descriptionVi: "Ảnh đại diện viền kính có chữ viết tắt dự phòng và chấm trạng thái.",
    code: `<Avatar alt="Minh Anh" status="online" />`,
    renderDemo: () => (
      <div className="flex items-center gap-3">
        <Avatar alt="Minh Anh" status="online" />
        <Avatar alt="Kenji Sato" status="busy" />
        <Avatar alt="Linh Pham" status="away" />
      </div>
    ),
  },
  {
    slug: "kbd",
    group: "ui",
    category: "Feedback & Data",
    categoryVi: "Phản hồi & Dữ liệu",
    title: "Kbd",
    titleVi: "Kbd",
    description: "Sculpted ceramic & glass keyboard shortcut keycap.",
    descriptionVi: "Phím tắt nổi kiểu gốm/kính sắc nét.",
    code: `<Kbd>⌘</Kbd> <Kbd>K</Kbd>`,
    renderDemo: () => (
      <div className="flex items-center gap-2 text-xs text-[var(--prism-muted)]">
        <span>Open Command Palette:</span>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
        <span className="ml-2">Switch Light:</span>
        <Kbd>⇧</Kbd>
        <Kbd>L</Kbd>
      </div>
    ),
  },
  {
    slug: "stat-metric",
    group: "ui",
    category: "Feedback & Data",
    categoryVi: "Phản hồi & Dữ liệu",
    title: "StatMetric",
    titleVi: "StatMetric",
    description: "Compact optical KPI tile with delta badge and geometric icon.",
    descriptionVi: "Ô chỉ số KPI quang học kèm huy hiệu tăng trưởng và biểu tượng hình học.",
    code: `<StatMetric label="Registry Coverage" value="100%" delta="101 live" />`,
    renderDemo: () => (
      <StatMetric
        label="Live Showcase Coverage"
        value="101 / 101"
        delta="100% live"
        icon={<ZapIcon size={16} />}
      />
    ),
  },
  {
    slug: "table",
    group: "ui",
    category: "Feedback & Data",
    categoryVi: "Phản hồi & Dữ liệu",
    title: "Table",
    titleVi: "Table",
    description: "Clean semantic glass table primitives for structured tabular display.",
    descriptionVi: "Bảng dữ liệu kính mờ ngữ nghĩa hiển thị dữ liệu dạng cột sạch sẽ.",
    code: `<Table><TableHeader>...</TableHeader><TableBody>...</TableBody></Table>`,
    renderDemo: () => (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Material</TableHead>
            <TableHead>Blur</TableHead>
            <TableHead>WCAG</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="prism-mono font-semibold">liquid-glass</TableCell>
            <TableCell className="prism-mono">24px</TableCell>
            <TableCell><Badge variant="success">AA</Badge></TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="prism-mono font-semibold">ceramic</TableCell>
            <TableCell className="prism-mono">10px</TableCell>
            <TableCell><Badge variant="success">AA</Badge></TableCell>
          </TableRow>
        </TableBody>
      </Table>
    ),
  },
  {
    slug: "code-block",
    group: "ui",
    category: "Feedback & Data",
    categoryVi: "Phản hồi & Dữ liệu",
    title: "CodeBlock & JsonInspector",
    titleVi: "CodeBlock & Trình soi JSON",
    description: "Optical code block with line numbers, highlight lines, copy feedback, plus interactive JsonInspector tree.",
    descriptionVi: "Khung hiển thị mã có số dòng, tô sáng dòng, chép nhanh kèm cây JsonInspector tương tác.",
    span: "full",
    code: `<CodeBlock filename="prism.tsx" highlightLines={[2]} code={snippet} />`,
    renderDemo: () => (
      <div className="grid gap-3 md:grid-cols-2">
        <CodeBlock
          filename="optics.tsx"
          language="tsx"
          highlightLines={[2]}
          code={`import { PrismProvider } from "@/components/ui/prism/PrismProvider";\nimport { OpticalCard } from "@/components/ui/prism/OpticalCard";\nexport const Card = () => <OpticalCard tilt>Glass</OpticalCard>;`}
        />
        <JsonInspector
          name="prismTokens"
          data={{
            version: "2.4.0",
            materials: ["liquid-glass", "acrylic", "ceramic", "anodized", "obsidian"],
            wcagAA: true,
            items: 113,
          }}
        />
      </div>
    ),
  },

  // Wave 6 (v2.4.0) — 12 Optical Micro-Components
  {
    slug: "segmented-control",
    group: "ui",
    category: "Actions",
    categoryVi: "Hành động",
    title: "OpticalSegmentedControl",
    titleVi: "OpticalSegmentedControl",
    description: "Tactile segmented radio group with a GPU transform-only sliding optical pill, roving tabindex, and concentric radius.",
    descriptionVi: "Bộ chọn phân đoạn với pill quang học trượt thuần transform trên GPU, điều hướng mũi tên và bo góc đồng tâm.",
    code: `<OpticalSegmentedControl value={mode} onValueChange={setMode} options={[{ value: "pointer", label: "Pointer" }, { value: "ambient", label: "Ambient" }, { value: "fixed", label: "Fixed" }]} />`,
    renderDemo: (locale) => <SegmentedControlDemo locale={locale} />,
  },
  {
    slug: "number-stepper",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Nhập liệu & Biểu mẫu",
    title: "NumberStepper",
    titleVi: "NumberStepper",
    description: "Precision numeric stepper with tabular-nums readout, hold-to-repeat acceleration, and spinbutton keyboard semantics.",
    descriptionVi: "Bộ tăng giảm số chính xác với chữ số tabular-nums, nhấn giữ tự lặp và chuẩn phím spinbutton.",
    code: `<NumberStepper value={blur} onValueChange={setBlur} min={0} max={32} step={2} unit="px" label="Blur Radius" />`,
    renderDemo: (locale) => <NumberStepperDemo locale={locale} />,
  },
  {
    slug: "status-dot",
    group: "ui",
    category: "Feedback & Data",
    categoryVi: "Phản hồi & Dữ liệu",
    title: "StatusDot",
    titleVi: "StatusDot",
    description: "Semantic presence dot with reduced-motion-safe pulse halo across online, syncing, away, busy, and offline states.",
    descriptionVi: "Chấm trạng thái ngữ nghĩa hỗ trợ vòng sáng pulse an toàn giảm chuyển động cho 5 trạng thái.",
    code: `<StatusDot status="online" label="Online" />\n<StatusDot status="syncing" label="Syncing" />`,
    renderDemo: (locale) => (
      <div className="flex flex-wrap items-center gap-4">
        <StatusDot status="online" label={locale === "vi" ? "Trực tuyến" : "Online"} />
        <StatusDot status="syncing" label={locale === "vi" ? "Đang đồng bộ" : "Syncing"} />
        <StatusDot status="away" label={locale === "vi" ? "Tạm vắng" : "Away"} />
        <StatusDot status="busy" label={locale === "vi" ? "Bận" : "Busy"} />
        <StatusDot status="offline" label={locale === "vi" ? "Ngoại tuyến" : "Offline"} />
      </div>
    ),
  },
  {
    slug: "callout",
    group: "ui",
    category: "Feedback & Data",
    categoryVi: "Phản hồi & Dữ liệu",
    title: "OpticalCallout",
    titleVi: "OpticalCallout",
    description: "Single-border architectural note callout with subtle tint, leading semantic stripe, optional action, and dismissal.",
    descriptionVi: "Khối chú giải một lớp viền hairline kèm dải chỉ báo dọc, nền tint nhẹ và nút đóng tùy chọn.",
    code: `<OpticalCallout tone="info" title="Optical Spec">Concentric inner radius scales automatically across 5 materials.</OpticalCallout>`,
    renderDemo: (locale) => <CalloutDemo locale={locale} />,
  },
  {
    slug: "copy-field",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Nhập liệu & Biểu mẫu",
    title: "CopyField",
    titleVi: "CopyField",
    description: "Single-border monospace copy field with right-edge scroll fade, fallback clipboard support, and live announcement.",
    descriptionVi: "Ô lệnh sao chép 1 viền duy nhất kèm gradient fade cuộn ngang, fallback clipboard và thông báo aria-live.",
    code: `<CopyField value="npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/optical-card.json" />`,
    renderDemo: (locale) => (
      <div className="flex flex-col gap-3">
        <CopyField
          value="npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/optical-card.json"
          label={locale === "vi" ? "Lệnh cài shadcn" : "shadcn Install Command"}
          copyLabel={locale === "vi" ? "Chép" : "Copy"}
          copiedLabel={locale === "vi" ? "Đã chép" : "Copied"}
        />
        <CopyField
          value="https://trungtien-org.github.io/prism-ui/r/registry.json"
          label={locale === "vi" ? "Endpoint Registry" : "Registry Endpoint"}
          copyLabel={locale === "vi" ? "Chép" : "Copy"}
          copiedLabel={locale === "vi" ? "Đã chép" : "Copied"}
        />
      </div>
    ),
  },
  {
    slug: "inline-edit",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Nhập liệu & Biểu mẫu",
    title: "InlineEdit",
    titleVi: "InlineEdit",
    description: "Zero-layout-shift inline editable text with identical view/edit box geometry, Enter save, and Escape cancel.",
    descriptionVi: "Chỉnh sửa văn bản tại chỗ không giật layout, lưu bằng Enter, hủy bằng Escape kèm hoàn trả focus.",
    code: `<InlineEdit defaultValue="Optical Studio v2.4" onSave={(v) => console.log(v)} />`,
    renderDemo: (locale) => <InlineEditDemo locale={locale} />,
  },
  {
    slug: "avatar-group",
    group: "ui",
    category: "Feedback & Data",
    categoryVi: "Phản hồi & Dữ liệu",
    title: "AvatarGroup",
    titleVi: "AvatarGroup",
    description: "Overlapping optical avatar stack with concentric cutout rings and interactive +N overflow counter.",
    descriptionVi: "Nhóm ảnh đại diện xếp chồng có vòng cắt đồng tâm và nút +N mở rộng số lượng thành viên.",
    code: `<AvatarGroup items={members} max={4} />`,
    renderDemo: (locale) => <AvatarGroupDemo locale={locale} />,
  },
  {
    slug: "rating",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Nhập liệu & Biểu mẫu",
    title: "PrismRating",
    titleVi: "PrismRating",
    description: "Accessible star rating with keyboard radiogroup navigation, pointer-only hover preview, and read-only display.",
    descriptionVi: "Đánh giá sao chuẩn radiogroup hỗ trợ phím mũi tên, xem trước bằng chuột và chế độ chỉ đọc.",
    code: `<PrismRating value={rating} onValueChange={setRating} showValue />`,
    renderDemo: (locale) => <RatingDemo locale={locale} />,
  },
  {
    slug: "sparkline",
    group: "ui",
    category: "Feedback & Data",
    categoryVi: "Phản hồi & Dữ liệu",
    title: "OpticalSparkline",
    titleVi: "OpticalSparkline",
    description: "Zero-dependency smooth SVG sparkline with pointer/keyboard scrubbing and fixed-height tabular readout.",
    descriptionVi: "Biểu đồ đường SVG siêu nhẹ hỗ trợ rê chuột & phím mũi tên soi từng điểm dữ liệu.",
    code: `<OpticalSparkline data={latency} valueFormatter={(v) => \`\${v}ms\`} />`,
    renderDemo: (locale) => (
      <div className="flex flex-wrap items-center justify-between gap-4">
        <OpticalSparkline
          data={[
            { value: 24, label: "08:00" },
            { value: 19, label: "09:00" },
            { value: 28, label: "10:00" },
            { value: 22, label: "11:00" },
            { value: 15, label: "12:00" },
            { value: 17, label: "13:00" },
            { value: 14, label: "14:00" },
            { value: 12, label: "15:00" },
          ]}
          width={260}
          height={54}
          valueFormatter={(v) => `${v}ms`}
          ariaLabel={locale === "vi" ? "Độ trễ khung hình" : "Frame latency"}
        />
        <span className="text-xs text-[var(--prism-muted)]">
          {locale === "vi"
            ? "Rê chuột hoặc bấm phím mũi tên để soi từng điểm."
            : "Hover or use arrow keys to scrub points."}
        </span>
      </div>
    ),
  },
  {
    slug: "meter",
    group: "ui",
    category: "Feedback & Data",
    categoryVi: "Phản hồi & Dữ liệu",
    title: "OpticalMeter",
    titleVi: "OpticalMeter",
    description: "3-zone capacity meter (Optimal / Elevated / Critical) using GPU scaleX fill and optional segmented ticks.",
    descriptionVi: "Thước đo dung lượng 3 vùng ngưỡng dùng transform scaleX mượt và tùy chọn chia vạch kiến trúc.",
    code: `<OpticalMeter value={74} label="Context Window" segmented />`,
    renderDemo: (locale) => (
      <div className="flex w-full flex-col gap-3">
        <OpticalMeter value={38} label={locale === "vi" ? "CPU Cụm máy" : "CPU Utilization"} size="sm" />
        <OpticalMeter value={74} label={locale === "vi" ? "Ngữ cảnh AI" : "Context Window"} size="sm" segmented />
        <OpticalMeter value={92} label="GPU VRAM" size="sm" />
      </div>
    ),
  },
  {
    slug: "slide-to-confirm",
    group: "ui",
    category: "Actions",
    categoryVi: "Hành động",
    title: "SlideToConfirm",
    titleVi: "SlideToConfirm",
    description: "High-stakes confirmation slider with 1:1 pointer capture drag, velocity commit threshold, and keyboard fallback.",
    descriptionVi: "Thanh trượt xác nhận thao tác quan trọng với kéo thả 1:1, ngưỡng vận tốc và hỗ trợ phím Enter/Space.",
    code: `<SlideToConfirm label="Slide to publish v2.4" onConfirm={publish} />`,
    renderDemo: (locale) => <SlideToConfirmDemo locale={locale} />,
  },
  {
    slug: "empty-state",
    group: "ui",
    category: "Feedback & Data",
    categoryVi: "Phản hồi & Dữ liệu",
    title: "EmptyState",
    titleVi: "EmptyState",
    description: "Calm material-aware empty state pedestal with role='status', clear guidance, and primary/secondary actions.",
    descriptionVi: "Khung trạng thái trống thoáng đãng chuẩn role='status', bệ icon quang học và nút khôi phục bộ lọc.",
    code: `<EmptyState title="No matches" description="Try another query." action={<Button>Reset</Button>} />`,
    renderDemo: (locale) => <EmptyStateDemo locale={locale} />,
  },
  {
    slug: "adaptive-surface",
    group: "ui",
    category: "Navigation & Layout",
    categoryVi: "Bố cục & Điều hướng",
    title: "AdaptiveSurface",
    titleVi: "AdaptiveSurface",
    description:
      "Semantic surface container separating optical translucent planes from calm solid matte reading surfaces.",
    descriptionVi:
      "Khung bề mặt tách bạch lớp kính quang học khỏi nền đọc lì ổn định, tự tôn trọng reduced-transparency.",
    code: `<AdaptiveSurface surfaceRole="reading" padding="md">Stable docs & prose</AdaptiveSurface>`,
    renderDemo: (locale) => (
      <div className="grid gap-3 sm:grid-cols-3">
        <AdaptiveSurface surfaceRole="optical" specular padding="sm">
          <span className="prism-mono text-[11px] font-semibold text-[var(--prism-accent)]">
            optical
          </span>
          <p className="mt-1 text-xs text-[var(--prism-fg-secondary)]">
            {locale === "vi" ? "Thanh nổi & sân khấu" : "Floating toolbars & stage"}
          </p>
        </AdaptiveSurface>
        <AdaptiveSurface surfaceRole="reading" padding="sm">
          <span className="prism-mono text-[11px] font-semibold text-[var(--prism-accent)]">
            reading
          </span>
          <p className="mt-1 text-xs text-[var(--prism-fg-secondary)]">
            {locale === "vi" ? "Tài liệu & chữ ổn định" : "Calm solid docs & tables"}
          </p>
        </AdaptiveSurface>
        <AdaptiveSurface surfaceRole="recessed" padding="sm">
          <span className="prism-mono text-[11px] font-semibold text-[var(--prism-accent)]">
            recessed
          </span>
          <p className="mt-1 text-xs text-[var(--prism-fg-secondary)]">
            {locale === "vi" ? "Khay nhóm điều khiển" : "Inset control tray"}
          </p>
        </AdaptiveSurface>
      </div>
    ),
  },
  {
    slug: "depth-slider",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Nhập liệu & Biểu mẫu",
    title: "DepthSlider",
    titleVi: "DepthSlider",
    description:
      "Calibrated optical parameter slider with tabular numeric readout, tick scale, and double-click reset.",
    descriptionVi:
      "Thanh trượt thông số quang học có vạch chia, số tabular và nhấn đúp để đặt lại.",
    code: `<DepthSlider label="Light Azimuth" defaultValue={135} min={0} max={360} unit="°" />`,
    renderDemo: (locale) => (
      <div className="flex flex-col gap-3">
        <DepthSlider
          label={locale === "vi" ? "Góc nguồn sáng" : "Light Azimuth"}
          defaultValue={135}
          min={0}
          max={360}
          step={5}
          unit="°"
        />
        <DepthSlider
          label={locale === "vi" ? "Cường độ đèn studio" : "Studio Key Intensity"}
          defaultValue={76}
          min={20}
          max={100}
          unit="%"
        />
      </div>
    ),
  },
  {
    slug: "material-picker",
    group: "ui",
    category: "Inputs & Forms",
    categoryVi: "Nhập liệu & Biểu mẫu",
    title: "MaterialPicker",
    titleVi: "MaterialPicker",
    description:
      "Compact tactile 5-material switcher for studio inspectors and toolbars with optional Light/Dark toggle.",
    descriptionVi:
      "Bộ chọn 5 vật liệu gọn gàng cho inspector và thanh công cụ, kèm nút chuyển Sáng/Tối.",
    code: `<MaterialPicker layout="strip" showModeToggle />`,
    renderDemo: (locale) => <MaterialPicker locale={locale} layout="strip" showModeToggle />,
  },
];

function SegmentedControlDemo({ locale }: { locale: "en" | "vi" }) {
  const [val, setVal] = React.useState<"pointer" | "ambient" | "fixed">("pointer");
  const [sz, setSz] = React.useState<"sm" | "md">("md");
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <OpticalSegmentedControl
          size={sz}
          value={val}
          onValueChange={setVal}
          ariaLabel={locale === "vi" ? "Chế độ chiếu sáng" : "Light mode"}
          options={[
            { value: "pointer", label: locale === "vi" ? "Theo chuột" : "Pointer" },
            { value: "ambient", label: locale === "vi" ? "Quỹ đạo" : "Ambient" },
            { value: "fixed", label: locale === "vi" ? "Cố định" : "Fixed" },
          ]}
        />
        <OpticalSegmentedControl
          size="sm"
          value={sz}
          onValueChange={setSz}
          ariaLabel="Control size"
          options={[
            { value: "sm", label: "sm" },
            { value: "md", label: "md" },
          ]}
        />
      </div>
      <p className="prism-mono text-xs text-[var(--prism-muted)]">
        {locale === "vi" ? "Đang chọn" : "Selected"}: <strong className="text-[var(--prism-accent)]">{val}</strong>
      </p>
    </div>
  );
}

function NumberStepperDemo({ locale }: { locale: "en" | "vi" }) {
  const [blur, setBlur] = React.useState(16);
  return (
    <div className="flex flex-wrap items-center gap-4">
      <NumberStepper
        value={blur}
        onValueChange={setBlur}
        min={0}
        max={32}
        step={2}
        unit="px"
        label={locale === "vi" ? "Độ mờ quang học" : "Blur Radius"}
      />
      <div
        className="prism-surface flex h-12 flex-1 min-w-[140px] items-center justify-center rounded-[var(--prism-radius-sm)] px-3 text-xs font-medium text-[var(--prism-fg)]"
        style={{ backdropFilter: `blur(${blur}px)` }}
      >
        {locale === "vi" ? `Xem trước ${blur}px` : `Preview ${blur}px blur`}
      </div>
    </div>
  );
}

function CalloutDemo({ locale }: { locale: "en" | "vi" }) {
  const [tone, setTone] = React.useState<"info" | "success" | "warning" | "danger" | "neutral">("info");
  return (
    <div className="flex flex-col gap-3">
      <OpticalSegmentedControl
        size="sm"
        value={tone}
        onValueChange={setTone}
        options={[
          { value: "info", label: "info" },
          { value: "success", label: "success" },
          { value: "warning", label: "warning" },
          { value: "danger", label: "danger" },
          { value: "neutral", label: "neutral" },
        ]}
      />
      <OpticalCallout
        key={tone}
        tone={tone}
        title={locale === "vi" ? `Ghi chú trạng thái ${tone}` : `${tone.toUpperCase()} optical callout`}
        dismissible
      >
        {locale === "vi"
          ? "Thiết kế đúng 1 lớp viền hairline, nền tint nhẹ và tương phản WCAG AA trên cả 5 vật liệu."
          : "Single hairline border with subtle tonal tint and verified WCAG AA legibility across all 5 materials."}
      </OpticalCallout>
    </div>
  );
}

function InlineEditDemo({ locale }: { locale: "en" | "vi" }) {
  const [title, setTitle] = React.useState("Optical Light Studio v2.4");
  const [saved, setSaved] = React.useState(false);
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <InlineEdit
        value={title}
        onSave={(next) => {
          setTitle(next);
          setSaved(true);
          window.setTimeout(() => setSaved(false), 1500);
        }}
        ariaLabel={locale === "vi" ? "Tên không gian" : "Workspace name"}
      />
      <span className="text-xs text-[var(--prism-muted)]">
        {saved
          ? locale === "vi"
            ? "Đã lưu thay đổi"
            : "Saved"
          : locale === "vi"
            ? "Nhấn để sửa · Enter lưu · Esc hủy"
            : "Click to edit · Enter saves · Esc cancels"}
      </span>
    </div>
  );
}

function AvatarGroupDemo({ locale }: { locale: "en" | "vi" }) {
  const [expanded, setExpanded] = React.useState(false);
  const members = [
    { id: "1", alt: "Linh Tran", status: "online" as const },
    { id: "2", alt: "Minh Nguyen", status: "busy" as const },
    { id: "3", alt: "An Pham", status: "away" as const },
    { id: "4", alt: "Huy Le", status: "online" as const },
    { id: "5", alt: "Sora Sato", status: "offline" as const },
    { id: "6", alt: "Kai Ito", status: "online" as const },
  ];
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <AvatarGroup
        items={members}
        max={expanded ? members.length : 4}
        onOverflowClick={() => setExpanded(true)}
      />
      <Button size="xs" variant="glass" onClick={() => setExpanded((e) => !e)}>
        {expanded
          ? locale === "vi"
            ? "Thu gọn (max 4)"
            : "Collapse (max 4)"
          : locale === "vi"
            ? "Hiện đủ 6 người"
            : "Show all 6"}
      </Button>
    </div>
  );
}

function RatingDemo({ locale }: { locale: "en" | "vi" }) {
  const [score, setScore] = React.useState(4);
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <PrismRating
        value={score}
        onValueChange={setScore}
        showValue
        label={locale === "vi" ? "Đánh giá chất liệu" : "Material rating"}
      />
      <div className="flex items-center gap-2 text-xs text-[var(--prism-muted)]">
        <span>{locale === "vi" ? "Chỉ đọc:" : "Read-only:"}</span>
        <PrismRating value={4.8} readOnly showValue size="sm" />
      </div>
    </div>
  );
}

function SlideToConfirmDemo({ locale }: { locale: "en" | "vi" }) {
  const [confirmed, setConfirmed] = React.useState(false);
  return (
    <div className="flex w-full items-center justify-center">
      <SlideToConfirm
        label={locale === "vi" ? "Trượt để phát hành v2.4" : "Slide to publish v2.4"}
        confirmedLabel={locale === "vi" ? "Đã xác nhận phát hành" : "Published v2.4"}
        confirmed={confirmed}
        onConfirm={() => setConfirmed(true)}
        onReset={() => setConfirmed(false)}
      />
    </div>
  );
}


function PrismProviderDemo({ locale }: { locale: "en" | "vi" }) {
  const order = ["ceramic", "liquid-glass", "anodized", "obsidian"] as const;
  const [idx, setIdx] = React.useState(0);
  const active = order[idx];
  return (
    <PrismProvider target="self" theme={active} defaultMode={active === "obsidian" ? "dark" : "light"}>
      <div className="prism-canvas flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
        <div>
          <p className="text-xs font-semibold text-[var(--prism-fg)]">
            {locale === "vi" ? `Vùng cô lập: ${active}` : `Scoped stage: ${active}`}
          </p>
          <p className="text-[11px] text-[var(--prism-muted)]">
            target=&quot;self&quot;
          </p>
        </div>
        <Button size="xs" variant="primary" onClick={() => setIdx((i) => (i + 1) % order.length)}>
          {locale === "vi" ? "Đổi vật liệu cục bộ" : "Cycle Scoped Material"}
        </Button>
      </div>
    </PrismProvider>
  );
}

function ButtonVariantsDemo({ locale }: { locale: "en" | "vi" }) {
  const [lastVariant, setLastVariant] = React.useState<string>("");
  const [clicks, setClicks] = React.useState(0);
  const trigger = (variant: string) => {
    setLastVariant(variant);
    setClicks((c) => c + 1);
  };
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        <Button variant="primary" size="sm" onClick={() => trigger("primary")}>Primary</Button>
        <Button variant="glass" size="sm" onClick={() => trigger("glass")}>Glass</Button>
        <Button variant="soft" size="sm" onClick={() => trigger("soft")}>Soft</Button>
        <Button variant="outline" size="sm" onClick={() => trigger("outline")}>Outline</Button>
        <Button variant="ghost" size="sm" onClick={() => trigger("ghost")}>Ghost</Button>
        <Button variant="danger" size="sm" onClick={() => trigger("danger")}>Danger</Button>
      </div>
      <div className="flex items-center justify-between gap-2 text-xs text-[var(--prism-muted)]">
        <span className="prism-mono">
          {lastVariant
            ? locale === "vi"
              ? `Đã bấm: ${lastVariant} (×${clicks})`
              : `Triggered: ${lastVariant} (×${clicks})`
            : locale === "vi"
              ? "Nhấn bất kỳ biến thể nào để thử"
              : "Click any variant to test"}
        </span>
        {clicks > 0 ? (
          <button
            type="button"
            onClick={() => {
              setLastVariant("");
              setClicks(0);
            }}
            className="prism-focus-ring cursor-pointer underline hover:text-[var(--prism-fg)]"
          >
            {locale === "vi" ? "Đặt lại" : "Reset"}
          </button>
        ) : null}
      </div>
    </div>
  );
}

function IconButtonDemo({ locale }: { locale: "en" | "vi" }) {
  const [active, setActive] = React.useState("sparkle");
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2.5">
        <IconButton
          aria-label="Primary sparkle"
          aria-pressed={active === "sparkle"}
          variant={active === "sparkle" ? "primary" : "glass"}
          onClick={() => setActive("sparkle")}
        >
          <SparklesIcon size={16} />
        </IconButton>
        <IconButton
          aria-label="Glass zap"
          aria-pressed={active === "zap"}
          variant={active === "zap" ? "primary" : "glass"}
          onClick={() => setActive("zap")}
        >
          <ZapIcon size={16} />
        </IconButton>
        <IconButton
          aria-label="Soft trend"
          aria-pressed={active === "trend"}
          variant={active === "trend" ? "primary" : "soft"}
          onClick={() => setActive("trend")}
        >
          <TrendUpIcon size={16} />
        </IconButton>
        <IconButton
          aria-label="Outline search"
          aria-pressed={active === "search"}
          variant={active === "search" ? "primary" : "outline"}
          onClick={() => setActive("search")}
        >
          <SearchIcon size={16} />
        </IconButton>
      </div>
      <span className="prism-mono text-xs text-[var(--prism-muted)]">
        {locale === "vi" ? `Công cụ: ${active}` : `Active tool: ${active}`}
      </span>
    </div>
  );
}

function FormFieldValidationDemo({ locale }: { locale: "en" | "vi" }) {
  const [passphrase, setPassphrase] = React.useState("short");
  const [blurPx, setBlurPx] = React.useState(24);
  const [error, setError] = React.useState("");
  const [saved, setSaved] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passphrase.trim().length < 12) {
      setError(
        locale === "vi"
          ? "Cần tối thiểu 12 ký tự (hiện có " + passphrase.trim().length + ")."
          : "Minimum 12 characters required (currently " + passphrase.trim().length + ").",
      );
      setSaved("");
      return;
    }
    setError("");
    setSaved(
      locale === "vi"
        ? `Đã xác nhận mẫu cục bộ (blur ${blurPx}px).`
        : `Confirmed local demo profile (${blurPx}px blur).`,
    );
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <FormField
        label={locale === "vi" ? "Mật khẩu Studio (Demo)" : "Studio Passphrase (Demo)"}
        description={locale === "vi" ? "Tối thiểu 12 ký tự" : "Minimum 12 characters"}
        error={error}
        required
      >
        <PasswordInput
          value={passphrase}
          onChange={(e) => {
            setPassphrase(e.target.value);
            if (error && e.target.value.trim().length >= 12) setError("");
          }}
        />
      </FormField>
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="flex-1"><SearchInput placeholder="Filter keys..." /></div>
        <NumberInput value={blurPx} onValueChange={setBlurPx} suffix="px" min={0} max={64} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Button type="submit" size="xs" variant="primary">
            {locale === "vi" ? "Kiểm tra & Lưu mẫu" : "Validate & Save Demo"}
          </Button>
          <Button
            type="button"
            size="xs"
            variant="ghost"
            onClick={() => {
              setPassphrase("short");
              setBlurPx(24);
              setError("");
              setSaved("");
            }}
          >
            {locale === "vi" ? "Đặt lại" : "Reset"}
          </Button>
        </div>
        {saved ? <span className="text-xs font-medium text-[var(--prism-success)]">{saved}</span> : null}
      </div>
    </form>
  );
}

function InputGroupDemo({ locale }: { locale: "en" | "vi" }) {
  const [slug, setSlug] = React.useState("optics");
  const [bound, setBound] = React.useState<string>("");
  const [err, setErr] = React.useState<string>("");

  const handleBind = () => {
    const clean = slug.trim().toLowerCase();
    if (!/^[a-z0-9-]{3,24}$/.test(clean)) {
      setErr(
        locale === "vi"
          ? "Chỉ dùng a-z, 0-9, dấu gạch ngang (3-24 ký tự)."
          : "Use 3-24 lowercase letters, digits, or hyphens.",
      );
      return;
    }
    setErr("");
    setBound(`https://${clean}.prism.dev`);
  };

  return (
    <div className="flex flex-col gap-2">
      <InputGroup
        prefix="https://"
        suffix=".prism.dev"
        value={slug}
        onChange={(e) => {
          setSlug(e.target.value);
          if (err) setErr("");
        }}
        action={
          <Button size="xs" variant="primary" onClick={handleBind}>
            {locale === "vi" ? "Gắn mẫu" : "Bind"}
          </Button>
        }
      />
      {err ? <p className="text-xs text-[var(--prism-danger)]">{err}</p> : null}
      {bound ? (
        <div className="flex items-center justify-between gap-2 text-xs text-[var(--prism-success)]">
          <span className="prism-mono">{bound} (demo)</span>
          <button
            type="button"
            onClick={() => {
              setSlug("optics");
              setBound("");
              setErr("");
            }}
            className="prism-focus-ring cursor-pointer text-[var(--prism-muted)] underline hover:text-[var(--prism-fg)]"
          >
            {locale === "vi" ? "Đặt lại" : "Reset"}
          </button>
        </div>
      ) : null}
    </div>
  );
}

function DialogDemo({ locale }: { locale: "en" | "vi" }) {
  const [open, setOpen] = React.useState(false);
  const [applied, setApplied] = React.useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title={locale === "vi" ? "Hiệu chỉnh Quang học (Demo)" : "Optical Calibration (Demo)"}
        description={
          locale === "vi"
            ? "Hộp thoại đồng bộ vật liệu hiện tại, đóng bằng Escape hoặc nút xác nhận."
            : "Floating modal inheriting active material tokens. Close with Escape or actions below."
        }
        trigger={
          <Button variant="primary" size="sm">
            {locale === "vi" ? "Mở Hộp thoại Quang học" : "Open Optical Dialog"}
          </Button>
        }
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setOpen(false)}>
              {locale === "vi" ? "Hủy" : "Cancel"}
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setApplied(true);
                setOpen(false);
              }}
            >
              {locale === "vi" ? "Áp dụng" : "Apply"}
            </Button>
          </>
        }
      >
        <LiquidProgressBar value={94} label="Contrast Score" tone="success" />
      </Dialog>
      {applied ? (
        <div className="flex items-center gap-2 text-xs">
          <Badge variant="success">{locale === "vi" ? "Đã áp dụng" : "Applied"}</Badge>
          <button
            type="button"
            onClick={() => setApplied(false)}
            className="prism-focus-ring cursor-pointer text-[var(--prism-muted)] underline"
          >
            {locale === "vi" ? "Đặt lại" : "Reset"}
          </button>
        </div>
      ) : null}
    </div>
  );
}

function AlertDialogDemo({ locale }: { locale: "en" | "vi" }) {
  const [status, setStatus] = React.useState<string>("");
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-wrap gap-2">
        <AlertDialog
          tone="danger"
          title={locale === "vi" ? "Đặt lại không gian mẫu?" : "Reset Optical Workspace?"}
          description={
            locale === "vi"
              ? "Chỉ ảnh hưởng trạng thái demo cục bộ, không xóa dữ liệu thật."
              : "Affects local demo state only — restores calibration overrides."
          }
          confirmLabel={locale === "vi" ? "Đặt lại ngay" : "Reset Now"}
          onConfirm={() => setStatus(locale === "vi" ? "Đã đặt lại cục bộ" : "Workspace reset (local)")}
          trigger={<Button variant="danger" size="sm">Danger Confirm</Button>}
        />
        <AlertDialog
          tone="info"
          title={locale === "vi" ? "Đồng bộ Metadata (Demo)" : "Sync Registry Metadata (Demo)"}
          description={
            locale === "vi"
              ? "Mô phỏng kiểm tra 118 mục registry cục bộ."
              : "Simulate verifying 118 shadcn-compatible registry payloads locally."
          }
          confirmLabel="Sync"
          onConfirm={() => setStatus(locale === "vi" ? "Đã kiểm tra 118 mục (demo)" : "118 items verified (demo)")}
          trigger={<Button variant="glass" size="sm">Info Confirm</Button>}
        />
      </div>
      {status ? (
        <div className="flex items-center justify-between gap-2 text-xs text-[var(--prism-fg-secondary)]">
          <span>{status}</span>
          <button
            type="button"
            onClick={() => setStatus("")}
            className="prism-focus-ring cursor-pointer text-[var(--prism-muted)] underline"
          >
            {locale === "vi" ? "Hoàn tác" : "Undo"}
          </button>
        </div>
      ) : null}
    </div>
  );
}

function TooltipDemo({ locale }: { locale: "en" | "vi" }) {
  const [pinned, setPinned] = React.useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Tooltip content="60fps pointer-reactive specular highlight">
        <Button
          variant="outline"
          size="sm"
          aria-pressed={pinned}
          onClick={() => setPinned((p) => !p)}
        >
          {locale === "vi" ? "Di chuột hoặc nhấn thử" : "Hover or Click for Tooltip"}
        </Button>
      </Tooltip>
      {pinned ? (
        <span className="prism-mono text-xs text-[var(--prism-accent)]">
          {locale === "vi" ? "60fps phản sáng theo con trỏ" : "60fps pointer-reactive specular"}
        </span>
      ) : null}
    </div>
  );
}

function DropdownMenuDemo({ locale }: { locale: "en" | "vi" }) {
  const { lightVector, setLightMode, setLightVector } = usePrism();
  const initialCache = ["optical-card.json", "spatial-toolbar.json", "tokens.css"];
  const [cacheItems, setCacheItems] = React.useState<string[]>(initialCache);
  const [copyStatus, setCopyStatus] = React.useState<string>("");

  const copyRegistryUrl = async () => {
    const url = "https://trungtien-org.github.io/prism-ui/r/dropdown-menu.json";
    const ok = await copyTextSafely(url);
    setCopyStatus(
      ok
        ? locale === "vi"
          ? "Đã chép URL thật"
          : "Copied real URL"
        : locale === "vi"
          ? "Lỗi sao chép — trình duyệt chặn clipboard"
          : "Copy failed — clipboard denied",
    );
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <DropdownMenu
          trigger={<Button variant="glass" size="sm">Surface Actions ▾</Button>}
          items={[
            {
              id: "copy",
              label: "Copy Registry URL",
              shortcut: "⌘C",
              onSelect: () => {
                void copyRegistryUrl();
              },
            },
            {
              id: "light",
              label: "Rotate Light +45°",
              shortcut: "⌘L",
              onSelect: () => {
                setLightMode("fixed");
                setLightVector({ angle: (Math.round(lightVector.angle) + 45) % 360 });
              },
            },
            {
              id: "del",
              label: `Clear Demo Cache (${cacheItems.length})`,
              danger: true,
              onSelect: () => setCacheItems([]),
            },
          ]}
        />
        <span className="prism-mono text-xs text-[var(--prism-muted)]">
          {Math.round(lightVector.angle)}°{copyStatus ? ` · ${copyStatus}` : ""}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-1.5" data-dropdown-cache-count={cacheItems.length}>
          {cacheItems.length > 0 ? (
            cacheItems.map((entry) => (
              <Badge key={entry} variant="glass" className="prism-mono text-[11px]">
                {entry}
              </Badge>
            ))
          ) : (
            <span className="text-[var(--prism-muted)]">
              {locale === "vi" ? "Bộ đệm mẫu trống (0 mục)" : "Demo cache empty (0 items)"}
            </span>
          )}
        </div>
        {cacheItems.length === 0 ? (
          <button
            type="button"
            onClick={() => setCacheItems(initialCache)}
            className="prism-focus-ring cursor-pointer text-[var(--prism-accent)] underline"
          >
            {locale === "vi" ? "Khôi phục 3 mục" : "Restore 3 items"}
          </button>
        ) : null}
      </div>
    </div>
  );
}

function CommandPaletteDemo({ locale }: { locale: "en" | "vi" }) {
  const { theme, mode, setTheme, toggleMode } = usePrism();
  const [copyFeedback, setCopyFeedback] = React.useState<string>("");

  const copyInstall = async () => {
    const cmd = "npx shadcn@latest add https://trungtien-org.github.io/prism-ui/r/optical-card.json";
    const ok = await copyTextSafely(cmd);
    setCopyFeedback(
      ok
        ? locale === "vi"
          ? "Đã chép lệnh cài vào clipboard"
          : "Copied install command to clipboard"
        : locale === "vi"
          ? "Lỗi sao chép — trình duyệt chặn clipboard"
          : "Copy failed — clipboard unavailable",
    );
  };

  return (
    <div className="flex flex-col gap-2.5">
      <CommandPalette
        items={[
          {
            id: "ceramic",
            label: "Switch Material -> Ceramic",
            description: "Applies data-prism-theme='ceramic' immediately",
            shortcut: "⌘1",
            onSelect: () => setTheme("ceramic"),
          },
          {
            id: "mode",
            label: "Toggle Light / Dark Studio",
            description: "Flips data-prism-mode between light and dark",
            shortcut: "⌘D",
            onSelect: () => toggleMode(),
          },
          {
            id: "copy",
            label: "Copy OpticalCard Command",
            description: "Writes real npx shadcn@latest add command to clipboard",
            shortcut: "⌘C",
            onSelect: () => {
              void copyInstall();
            },
          },
        ]}
      />
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--prism-muted)]">
        <span className="prism-mono">
          Active: {theme} / {mode}
          {copyFeedback ? ` · ${copyFeedback}` : ""}
        </span>
      </div>
    </div>
  );
}

function EmptyStateDemo({ locale }: { locale: "en" | "vi" }) {
  const [restored, setRestored] = React.useState(false);
  if (restored) {
    return (
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[var(--prism-fg)]">
            {locale === "vi" ? "3 mục mẫu đã được khôi phục" : "3 sample items restored"}
          </span>
          <Button size="xs" variant="outline" onClick={() => setRestored(false)}>
            {locale === "vi" ? "Xóa để xem trạng thái trống" : "Clear to EmptyState"}
          </Button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Badge variant="glass">OpticalCard</Badge>
          <Badge variant="glass">SpatialToolbar</Badge>
          <Badge variant="glass">GlassInspector</Badge>
        </div>
      </div>
    );
  }
  return (
    <EmptyState
      compact
      icon={<SearchIcon size={18} />}
      title={
        locale === "vi"
          ? "Không tìm thấy thành phần phù hợp"
          : "No optical components matched"
      }
      description={
        locale === "vi"
          ? "Nhấn khôi phục để hiển thị lại danh sách mẫu."
          : "Click reset to restore sample optical components."
      }
      action={
        <Button size="xs" variant="primary" onClick={() => setRestored(true)}>
          {locale === "vi" ? "Khôi phục danh sách" : "Reset filters"}
        </Button>
      }
    />
  );
}
