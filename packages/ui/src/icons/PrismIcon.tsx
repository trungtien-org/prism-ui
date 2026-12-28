import * as React from "react";

export interface PrismIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  strokeWidth?: number;
}

export type PrismIconComponent = React.FC<PrismIconProps>;

function createPrismIcon(
  displayName: string,
  renderPaths: () => React.ReactNode,
): PrismIconComponent {
  const Icon: PrismIconComponent = ({
    size = 18,
    strokeWidth = 1.65,
    className,
    ...props
  }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={props["aria-label"] ? undefined : true}
      className={className}
      {...props}
    >
      {renderPaths()}
    </svg>
  );
  Icon.displayName = displayName;
  return Icon;
}

export const PrismLogoIcon = createPrismIcon("PrismLogoIcon", () => (
  <>
    <polygon points="12 2.5 21 19 3 19" />
    <path d="M12 2.5L15.2 19" />
    <path d="M7.6 11L19.5 16.2" />
  </>
));

export const SunIcon = createPrismIcon("SunIcon", () => (
  <>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </>
));

export const MoonIcon = createPrismIcon("MoonIcon", () => (
  <path d="M20.2 14.4A8.2 8.2 0 1 1 9.6 3.8a6.6 6.6 0 0 0 10.6 10.6Z" />
));

export const SparklesIcon = createPrismIcon("SparklesIcon", () => (
  <>
    <path d="M12 3l1.6 4.8L18.4 9.4l-4.8 1.6L12 15.8l-1.6-4.8L5.6 9.4l4.8-1.6Z" />
    <path d="M19 15l.7 2.1 2.1.7-2.1.7-.7 2.1-.7-2.1-2.1-.7 2.1-.7Z" />
  </>
));

export const LayersIcon = createPrismIcon("LayersIcon", () => (
  <>
    <polygon points="12 3 21 8 12 13 3 8 12 3" />
    <polyline points="3 12.5 12 17.5 21 12.5" />
    <polyline points="3 17 12 22 21 17" />
  </>
));

export const DropletIcon = createPrismIcon("DropletIcon", () => (
  <path d="M12 3.2c-3.8 4.9-6.5 8.1-6.5 11.3a6.5 6.5 0 0 0 13 0c0-3.2-2.7-6.4-6.5-11.3Z" />
));

export const ApertureIcon = createPrismIcon("ApertureIcon", () => (
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M14.3 8l5.2 9M9.7 8h10.4M7.4 12l5.2-9M9.7 16l-5.2-9M14.3 16H3.9M16.6 12l-5.2 9" />
  </>
));

export const CompassIcon = createPrismIcon("CompassIcon", () => (
  <>
    <circle cx="12" cy="12" r="9" />
    <polygon points="15.8 8.2 13.7 13.7 8.2 15.8 10.3 10.3 15.8 8.2" />
  </>
));

export const VolumeOnIcon = createPrismIcon("VolumeOnIcon", () => (
  <>
    <polygon points="11 5 6 9 2.5 9 2.5 15 6 15 11 19 11 5" />
    <path d="M15.2 8.8a4.8 4.8 0 0 1 0 6.4" />
    <path d="M18.2 6.2a8.5 8.5 0 0 1 0 11.6" />
  </>
));

export const VolumeOffIcon = createPrismIcon("VolumeOffIcon", () => (
  <>
    <polygon points="11 5 6 9 2.5 9 2.5 15 6 15 11 19 11 5" />
    <path d="M21 9.5l-5 5M16 9.5l5 5" />
  </>
));

export const SearchIcon = createPrismIcon("SearchIcon", () => (
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.8-3.8" />
  </>
));

export const CommandIcon = createPrismIcon("CommandIcon", () => (
  <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3Z" />
));

export const CheckIcon = createPrismIcon("CheckIcon", () => (
  <polyline points="5 12.5 9.8 17.2 19 8" />
));

export const CloseIcon = createPrismIcon("CloseIcon", () => (
  <path d="M18 6L6 18M6 6l12 12" />
));

export const PlusIcon = createPrismIcon("PlusIcon", () => (
  <path d="M12 5v14M5 12h14" />
));

export const MinusIcon = createPrismIcon("MinusIcon", () => (
  <path d="M5 12h14" />
));

export const ChevronDownIcon = createPrismIcon("ChevronDownIcon", () => (
  <polyline points="6 9 12 15 18 9" />
));

export const ChevronRightIcon = createPrismIcon("ChevronRightIcon", () => (
  <polyline points="9 6 15 12 9 18" />
));

export const ChevronLeftIcon = createPrismIcon("ChevronLeftIcon", () => (
  <polyline points="15 6 9 12 15 18" />
));

export const ArrowRightIcon = createPrismIcon("ArrowRightIcon", () => (
  <>
    <path d="M5 12h14" />
    <polyline points="13 6 19 12 13 18" />
  </>
));

export const ArrowUpRightIcon = createPrismIcon("ArrowUpRightIcon", () => (
  <>
    <path d="M7 17L17 7" />
    <polyline points="9 7 17 7 17 15" />
  </>
));

export const CopyIcon = createPrismIcon("CopyIcon", () => (
  <>
    <rect x="9" y="9" width="11" height="11" rx="2.5" />
    <path d="M6 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1" />
  </>
));

export const TerminalIcon = createPrismIcon("TerminalIcon", () => (
  <>
    <polyline points="4 17 10 11 4 5" />
    <line x1="12" y1="19" x2="20" y2="19" />
  </>
));

export const CodeIcon = createPrismIcon("CodeIcon", () => (
  <>
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </>
));

export const CpuIcon = createPrismIcon("CpuIcon", () => (
  <>
    <rect x="6" y="6" width="12" height="12" rx="2.5" />
    <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
    <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
  </>
));

export const SlidersIcon = createPrismIcon("SlidersIcon", () => (
  <>
    <line x1="4" y1="6" x2="20" y2="6" />
    <line x1="4" y1="12" x2="20" y2="12" />
    <line x1="4" y1="18" x2="20" y2="18" />
    <circle cx="9" cy="6" r="2" fill="currentColor" />
    <circle cx="15" cy="12" r="2" fill="currentColor" />
    <circle cx="11" cy="18" r="2" fill="currentColor" />
  </>
));

export const GlobeIcon = createPrismIcon("GlobeIcon", () => (
  <>
    <circle cx="12" cy="12" r="9" />
    <ellipse cx="12" cy="12" rx="4" ry="9" />
    <path d="M3.5 9h17M3.5 15h17" />
  </>
));

export const HomeIcon = createPrismIcon("HomeIcon", () => (
  <>
    <path d="M3.5 10.5L12 3.5l8.5 7" />
    <path d="M6 9v10.5a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V9" />
  </>
));

export const BellIcon = createPrismIcon("BellIcon", () => (
  <>
    <path d="M18 15H6c1.1-1.3 1.5-2.8 1.5-5.2a4.5 4.5 0 0 1 9 0c0 2.4.4 3.9 1.5 5.2Z" />
    <path d="M10.2 18.5a2 2 0 0 0 3.6 0" />
  </>
));

export const MicIcon = createPrismIcon("MicIcon", () => (
  <>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3.5M9 21.5h6" />
  </>
));

export const SendIcon = createPrismIcon("SendIcon", () => (
  <>
    <path d="M21 3L10 14" />
    <polygon points="21 3 14.5 21 10 14 3 9.5 21 3" />
  </>
));

export const PlayIcon = createPrismIcon("PlayIcon", () => (
  <polygon points="7 5 19 12 7 19 7 5" />
));

export const PauseIcon = createPrismIcon("PauseIcon", () => (
  <>
    <rect x="6" y="5" width="4" height="14" rx="1" />
    <rect x="14" y="5" width="4" height="14" rx="1" />
  </>
));

export const SkipNextIcon = createPrismIcon("SkipNextIcon", () => (
  <>
    <polygon points="5 5 15 12 5 19 5 5" />
    <line x1="18" y1="5" x2="18" y2="19" />
  </>
));

export const SkipPrevIcon = createPrismIcon("SkipPrevIcon", () => (
  <>
    <polygon points="19 5 9 12 19 19 19 5" />
    <line x1="6" y1="5" x2="6" y2="19" />
  </>
));

export const WalletIcon = createPrismIcon("WalletIcon", () => (
  <>
    <rect x="3" y="6" width="18" height="13" rx="3" />
    <path d="M16 12.5h5" />
    <circle cx="16.5" cy="12.5" r="1" fill="currentColor" />
  </>
));

export const TrendUpIcon = createPrismIcon("TrendUpIcon", () => (
  <>
    <polyline points="3 17 9 11 13 15 21 7" />
    <polyline points="15 7 21 7 21 13" />
  </>
));

export const ShieldIcon = createPrismIcon("ShieldIcon", () => (
  <path d="M12 3l7.5 3v5.5c0 4.6-3.1 8.1-7.5 9.5-4.4-1.4-7.5-4.9-7.5-9.5V6L12 3Z" />
));

export const LockIcon = createPrismIcon("LockIcon", () => (
  <>
    <rect x="5" y="11" width="14" height="10" rx="2.5" />
    <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
  </>
));

export const ZapIcon = createPrismIcon("ZapIcon", () => (
  <polygon points="13 2.5 4.5 13.5 11.5 13.5 11 21.5 19.5 10.5 12.5 10.5 13 2.5" />
));

export const CloudSunIcon = createPrismIcon("CloudSunIcon", () => (
  <>
    <path d="M12 4v1.5M17.5 6.5l-1 1M6.5 6.5l1 1" />
    <path d="M15.8 11a4 4 0 0 0-7.2-1.8" />
    <path d="M7 19h10.5a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.6-1.2A4 4 0 0 0 7 19Z" />
  </>
));

export const ThermometerIcon = createPrismIcon("ThermometerIcon", () => (
  <>
    <path d="M14 14.5V5a2 2 0 0 0-4 0v9.5a3.5 3.5 0 1 0 4 0Z" />
    <circle cx="12" cy="17.2" r="1.2" fill="currentColor" />
  </>
));

export const LampIcon = createPrismIcon("LampIcon", () => (
  <>
    <path d="M8 4h8l2.5 7.5h-13L8 4Z" />
    <path d="M12 11.5V20M8.5 20h7" />
  </>
));

export const FanIcon = createPrismIcon("FanIcon", () => (
  <>
    <circle cx="12" cy="12" r="2.2" />
    <path d="M12 9.8c0-3.2 2.4-5.8 4.8-5.3 2 .4 2.2 3.2-.8 5.2" />
    <path d="M14.2 12c3.2 0 5.8 2.4 5.3 4.8-.4 2-3.2 2.2-5.2-.8" />
    <path d="M12 14.2c0 3.2-2.4 5.8-4.8 5.3-2-.4-2.2-3.2.8-5.2" />
    <path d="M9.8 12c-3.2 0-5.8-2.4-5.3-4.8.4-2 3.2-2.2 5.2.8" />
  </>
));

export const MusicIcon = createPrismIcon("MusicIcon", () => (
  <>
    <path d="M9 17.5V6l11-2v11.5" />
    <circle cx="6.5" cy="17.5" r="2.5" />
    <circle cx="17.5" cy="15.5" r="2.5" />
  </>
));

export const EyeIcon = createPrismIcon("EyeIcon", () => (
  <>
    <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
    <circle cx="12" cy="12" r="2.5" />
  </>
));

export const GridIcon = createPrismIcon("GridIcon", () => (
  <>
    <rect x="3.5" y="3.5" width="7" height="7" rx="1.8" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="1.8" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="1.8" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="1.8" />
  </>
));

export const SettingsIcon = createPrismIcon("SettingsIcon", () => (
  <>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 3v2.2M12 18.8V21M4.6 6.2l1.8 1.2M17.6 16.6l1.8 1.2M3 12h2.2M18.8 12H21M4.6 17.8l1.8-1.2M17.6 7.4l1.8-1.2" />
  </>
));

export const UserIcon = createPrismIcon("UserIcon", () => (
  <>
    <circle cx="12" cy="8" r="3.8" />
    <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
  </>
));

export const AlertCircleIcon = createPrismIcon("AlertCircleIcon", () => (
  <>
    <circle cx="12" cy="12" r="9" />
    <line x1="12" y1="8" x2="12" y2="12.5" />
    <circle cx="12" cy="16" r="0.8" fill="currentColor" />
  </>
));

export const InfoIcon = createPrismIcon("InfoIcon", () => (
  <>
    <circle cx="12" cy="12" r="9" />
    <line x1="12" y1="11" x2="12" y2="16.5" />
    <circle cx="12" cy="7.8" r="0.8" fill="currentColor" />
  </>
));

export const MenuIcon = createPrismIcon("MenuIcon", () => (
  <>
    <line x1="4" y1="7" x2="20" y2="7" />
    <line x1="4" y1="12" x2="20" y2="12" />
    <line x1="4" y1="17" x2="20" y2="17" />
  </>
));

export const CalendarIcon = createPrismIcon("CalendarIcon", () => (
  <>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
    <line x1="8" y1="3" x2="8" y2="6.5" />
    <line x1="16" y1="3" x2="16" y2="6.5" />
    <line x1="3.5" y1="9.5" x2="20.5" y2="9.5" />
  </>
));

export const ClockIcon = createPrismIcon("ClockIcon", () => (
  <>
    <circle cx="12" cy="12" r="9" />
    <polyline points="12 7 12 12 15.5 14" />
  </>
));

export const FolderIcon = createPrismIcon("FolderIcon", () => (
  <path d="M3.5 6.5a2 2 0 0 1 2-2h4.2l2 2.4h6.8a2 2 0 0 1 2 2v8.6a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V6.5Z" />
));

export const UploadIcon = createPrismIcon("UploadIcon", () => (
  <>
    <path d="M12 16V4.5" />
    <polyline points="7.5 9 12 4.5 16.5 9" />
    <path d="M4 16.5v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
  </>
));

export const DownloadIcon = createPrismIcon("DownloadIcon", () => (
  <>
    <path d="M12 4.5V16" />
    <polyline points="7.5 11.5 12 16 16.5 11.5" />
    <path d="M4 16.5v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
  </>
));

export const TrashIcon = createPrismIcon("TrashIcon", () => (
  <>
    <path d="M4.5 7h15" />
    <path d="M9 7V4.8a1.3 1.3 0 0 1 1.3-1.3h3.4A1.3 1.3 0 0 1 15 4.8V7" />
    <path d="M6.5 7l.9 12a2 2 0 0 0 2 1.8h5.2a2 2 0 0 0 2-1.8l.9-12" />
  </>
));

export const RefreshIcon = createPrismIcon("RefreshIcon", () => (
  <>
    <path d="M20 12a8 8 0 1 1-2.3-5.6" />
    <polyline points="20 4.5 20 9 15.5 9" />
  </>
));

export const StarIcon = createPrismIcon("StarIcon", () => (
  <polygon points="12 3 14.8 8.7 21 9.6 16.5 14 17.6 20.2 12 17.2 6.4 20.2 7.5 14 3 9.6 9.2 8.7 12 3" />
));

export const HeartIcon = createPrismIcon("HeartIcon", () => (
  <path d="M12 20.2s-7.5-4.7-7.5-10.2A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 19.5 10c0 5.5-7.5 10.2-7.5 10.2Z" />
));

export const EyeOffIcon = createPrismIcon("EyeOffIcon", () => (
  <>
    <path d="M3 3l18 18" />
    <path d="M10.6 10.6a2.5 2.5 0 0 0 3.3 3.3" />
    <path d="M6.4 6.7C4 8.3 2.5 12 2.5 12s3.5 6 9.5 6c1.9 0 3.6-.5 5-1.3" />
    <path d="M9.8 6.2A9.8 9.8 0 0 1 12 6c6 0 9.5 6 9.5 6a14.4 14.4 0 0 1-2.4 3.1" />
  </>
));

export const KeyIcon = createPrismIcon("KeyIcon", () => (
  <>
    <circle cx="8" cy="15" r="4" />
    <path d="M11 12l8.5-8.5" />
    <path d="M16.5 6.5l2.5 2.5" />
    <path d="M14 9l2 2" />
  </>
));

export const FilterIcon = createPrismIcon("FilterIcon", () => (
  <polygon points="3.5 5 20.5 5 14 12.6 14 18.5 10 20 10 12.6 3.5 5" />
));

export const SortIcon = createPrismIcon("SortIcon", () => (
  <>
    <polyline points="8 7 12 3 16 7" />
    <polyline points="8 17 12 21 16 17" />
    <line x1="12" y1="3" x2="12" y2="21" />
  </>
));

export const GripIcon = createPrismIcon("GripIcon", () => (
  <>
    <circle cx="9.5" cy="7" r="1" fill="currentColor" />
    <circle cx="14.5" cy="7" r="1" fill="currentColor" />
    <circle cx="9.5" cy="12" r="1" fill="currentColor" />
    <circle cx="14.5" cy="12" r="1" fill="currentColor" />
    <circle cx="9.5" cy="17" r="1" fill="currentColor" />
    <circle cx="14.5" cy="17" r="1" fill="currentColor" />
  </>
));

export const ExternalLinkIcon = createPrismIcon("ExternalLinkIcon", () => (
  <>
    <path d="M14.5 4.5h5v5" />
    <path d="M19.5 4.5L11 13" />
    <path d="M18.5 13.5v4a2 2 0 0 1-2 2h-10a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2h4" />
  </>
));

export const MessageIcon = createPrismIcon("MessageIcon", () => (
  <path d="M4.5 6.5a2.5 2.5 0 0 1 2.5-2.5h10a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V16H7a2.5 2.5 0 0 1-2.5-2.5v-7Z" />
));

export const HashIcon = createPrismIcon("HashIcon", () => (
  <>
    <line x1="5" y1="9" x2="19" y2="9" />
    <line x1="5" y1="15" x2="19" y2="15" />
    <line x1="10" y1="4" x2="8" y2="20" />
    <line x1="16" y1="4" x2="14" y2="20" />
  </>
));

export const ActivityIcon = createPrismIcon("ActivityIcon", () => (
  <polyline points="3 12 7 12 9.5 5 14.5 19 17 12 21 12" />
));

export const BarChartIcon = createPrismIcon("BarChartIcon", () => (
  <>
    <line x1="6" y1="19" x2="6" y2="11" />
    <line x1="12" y1="19" x2="12" y2="5" />
    <line x1="18" y1="19" x2="18" y2="9" />
    <line x1="3.5" y1="19" x2="20.5" y2="19" />
  </>
));

export const KanbanIcon = createPrismIcon("KanbanIcon", () => (
  <>
    <rect x="3.5" y="4" width="4.5" height="15" rx="1.2" />
    <rect x="9.75" y="4" width="4.5" height="10" rx="1.2" />
    <rect x="16" y="4" width="4.5" height="12.5" rx="1.2" />
  </>
));

export const WifiIcon = createPrismIcon("WifiIcon", () => (
  <>
    <path d="M3.5 9.5a12.5 12.5 0 0 1 17 0" />
    <path d="M6.8 13a8 8 0 0 1 10.4 0" />
    <path d="M10.2 16.4a3 3 0 0 1 3.6 0" />
    <circle cx="12" cy="19.2" r="0.8" fill="currentColor" />
  </>
));

export const BluetoothIcon = createPrismIcon("BluetoothIcon", () => (
  <polyline points="7 7.5 17 16.5 12 21 12 3 17 7.5 7 16.5" />
));

export const MaximizeIcon = createPrismIcon("MaximizeIcon", () => (
  <>
    <polyline points="15 4 20 4 20 9" />
    <polyline points="9 20 4 20 4 15" />
    <line x1="20" y1="4" x2="14" y2="10" />
    <line x1="4" y1="20" x2="10" y2="14" />
  </>
));

export const FileIcon = createPrismIcon("FileIcon", () => (
  <>
    <path d="M6 3.5h7.5L18.5 8.5v12a1.5 1.5 0 0 1-1.5 1.5H6a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 6 3.5Z" />
    <polyline points="13.5 3.5 13.5 8.5 18.5 8.5" />
  </>
));

export const PRISM_ICONS = {
  PrismLogoIcon,
  SunIcon,
  MoonIcon,
  SparklesIcon,
  LayersIcon,
  DropletIcon,
  ApertureIcon,
  CompassIcon,
  VolumeOnIcon,
  VolumeOffIcon,
  SearchIcon,
  CommandIcon,
  CheckIcon,
  CloseIcon,
  PlusIcon,
  MinusIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ChevronLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CopyIcon,
  TerminalIcon,
  CodeIcon,
  CpuIcon,
  SlidersIcon,
  GlobeIcon,
  HomeIcon,
  BellIcon,
  MicIcon,
  SendIcon,
  PlayIcon,
  PauseIcon,
  SkipNextIcon,
  SkipPrevIcon,
  WalletIcon,
  TrendUpIcon,
  ShieldIcon,
  LockIcon,
  ZapIcon,
  CloudSunIcon,
  ThermometerIcon,
  LampIcon,
  FanIcon,
  MusicIcon,
  EyeIcon,
  GridIcon,
  SettingsIcon,
  UserIcon,
  AlertCircleIcon,
  InfoIcon,
  MenuIcon,
  CalendarIcon,
  ClockIcon,
  FolderIcon,
  UploadIcon,
  DownloadIcon,
  TrashIcon,
  RefreshIcon,
  StarIcon,
  HeartIcon,
  EyeOffIcon,
  KeyIcon,
  FilterIcon,
  SortIcon,
  GripIcon,
  ExternalLinkIcon,
  MessageIcon,
  HashIcon,
  ActivityIcon,
  BarChartIcon,
  KanbanIcon,
  WifiIcon,
  BluetoothIcon,
  MaximizeIcon,
  FileIcon,
} as const;

export type PrismIconName = keyof typeof PRISM_ICONS;

export const PRISM_ICON_NAMES = Object.keys(PRISM_ICONS) as PrismIconName[];
