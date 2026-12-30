import { afterEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import {
  CodeBlock,
  CopyField,
  ExportPanel,
  PrismProvider,
  PromptLibrary,
  SecretField,
} from "../index";

const originalClipboardDescriptor = Object.getOwnPropertyDescriptor(navigator, "clipboard");
const originalExecCommand = document.execCommand;

function mockClipboard(impl: { writeText: (t: string) => Promise<void> } | undefined) {
  Object.defineProperty(navigator, "clipboard", {
    value: impl,
    configurable: true,
    writable: true,
  });
}

afterEach(() => {
  vi.useRealTimers();
  if (originalClipboardDescriptor) {
    Object.defineProperty(navigator, "clipboard", originalClipboardDescriptor);
  } else {
    mockClipboard(undefined);
  }
  document.execCommand = originalExecCommand;
});

describe("Clipboard honesty across SecretField, PromptLibrary, CopyField, CodeBlock, ExportPanel", () => {
  it("reports real success and invokes callback when clipboard resolves with exact sample value", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    mockClipboard({ writeText });
    const onCopy = vi.fn();
    const onSelectPrompt = vi.fn();

    render(
      <PrismProvider target="self">
        <CopyField value="npx shadcn@latest add https://example.test/sample.json" onCopy={onCopy} />
        <SecretField label="Demo Token" value="demo_token_sample_0001" />
        <PromptLibrary onSelectPrompt={onSelectPrompt} />
        <CodeBlock code="const sample = 1;" filename="sample.ts" />
        <ExportPanel />
      </PrismProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: /^Copy npx shadcn/i }));
    await waitFor(() => expect(onCopy).toHaveBeenCalledWith("npx shadcn@latest add https://example.test/sample.json"));
    expect(writeText).toHaveBeenCalledWith("npx shadcn@latest add https://example.test/sample.json");

    fireEvent.click(screen.getByRole("button", { name: "Copy secret" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "Copied secret" })).toBeInTheDocument());
    expect(writeText).toHaveBeenCalledWith("demo_token_sample_0001");

    fireEvent.click(screen.getAllByRole("button", { name: /Copy Prompt/i })[0]);
    await waitFor(() => expect(onSelectPrompt).toHaveBeenCalledTimes(1));

    const codeCopyBtn = screen.getByRole("button", { name: /^Copy$/i });
    fireEvent.click(codeCopyBtn);
    await waitFor(() => expect(codeCopyBtn).toHaveTextContent("Copied"));
    expect(writeText).toHaveBeenCalledWith("const sample = 1;");

    const exportCopyBtn = screen.getByRole("button", { name: /^Copy CSS$/i });
    fireEvent.click(exportCopyBtn);
    await waitFor(() => expect(exportCopyBtn).toHaveTextContent("Copied"));
  });

  it("never fakes success or calls success callbacks when clipboard rejects and fallback fails", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("Permission denied"));
    mockClipboard({ writeText });
    document.execCommand = vi.fn().mockReturnValue(false);

    const onCopy = vi.fn();
    const onSelectPrompt = vi.fn();

    render(
      <PrismProvider target="self">
        <CopyField value="sample-copy-reject" onCopy={onCopy} />
        <SecretField label="Demo Token" value="demo_token_reject_0002" />
        <PromptLibrary onSelectPrompt={onSelectPrompt} />
        <CodeBlock code="const rejectTest = true;" filename="reject.ts" />
        <ExportPanel />
      </PrismProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: /^Copy sample-copy-reject/i }));
    await waitFor(() =>
      expect(screen.getByRole("button", { name: /^Copy sample-copy-reject/i })).toHaveTextContent(
        "Copy failed",
      ),
    );
    expect(onCopy).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Copy secret" }));
    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent(/Copy failed/i),
    );
    expect(screen.queryByRole("button", { name: "Copied secret" })).not.toBeInTheDocument();

    fireEvent.click(screen.getAllByRole("button", { name: /Copy Prompt/i })[0]);
    await waitFor(() =>
      expect(screen.getByText(/Copy failed — retry/i)).toBeInTheDocument(),
    );
    expect(onSelectPrompt).not.toHaveBeenCalled();

    const codeCopyBtn = screen.getByRole("button", { name: /^Copy$/i });
    fireEvent.click(codeCopyBtn);
    await waitFor(() => expect(codeCopyBtn).toHaveTextContent("Copy failed"));

    const exportCopyBtn = screen.getByRole("button", { name: /^Copy CSS$/i });
    fireEvent.click(exportCopyBtn);
    await waitFor(() => expect(exportCopyBtn).toHaveTextContent("Copy failed"));
  });

  it("handles unavailable clipboard API honestly and prevents stale success timers from masking new errors", async () => {
    vi.useFakeTimers();
    const writeText = vi
      .fn()
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error("Denied on second click"));
    mockClipboard({ writeText });
    document.execCommand = vi.fn().mockReturnValue(false);

    render(
      <PrismProvider target="self">
        <SecretField label="Timer Guard Token" value="demo_token_timer_0003" />
      </PrismProvider>,
    );

    // 1st click succeeds -> starts 1500ms timer
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copy secret" }));
      await Promise.resolve();
    });
    expect(screen.getByRole("button", { name: "Copied secret" })).toBeInTheDocument();

    // Advance 1000ms, then 2nd click rejects -> old 1500ms timer MUST be cancelled so error stays visible past t=1500ms!
    await act(async () => {
      vi.advanceTimersByTime(1000);
      fireEvent.click(screen.getByRole("button", { name: "Copied secret" }));
      await Promise.resolve();
    });
    expect(screen.getByRole("alert")).toHaveTextContent(/Copy failed/i);

    act(() => {
      vi.advanceTimersByTime(700); // t=1700ms (past original 1500ms timer)
    });
    expect(screen.getByRole("alert")).toHaveTextContent(/Copy failed/i);

    // Unavailable clipboard API (undefined) also reports error cleanly after error timer expires
    mockClipboard(undefined);
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copy secret" }));
      await Promise.resolve();
    });
    expect(screen.getByRole("alert")).toHaveTextContent(/Copy failed/i);
  });
});
