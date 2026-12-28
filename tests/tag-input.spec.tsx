import { describe, it, expect, vi, beforeEach, afterEach, beforeAll } from "vitest";
import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import { loadLocale } from "~/lib/i18n";

const mocks = vi.hoisted(() => ({
  fetchPopularTags: vi.fn(),
}));

vi.mock("~/features/pages/api", () => ({
  fetchPopularTags: mocks.fetchPopularTags,
}));

import { TagInput } from "~/components/TagInput";

beforeAll(async () => {
  await loadLocale("en");
});

beforeEach(() => {
  mocks.fetchPopularTags.mockReset();
  mocks.fetchPopularTags.mockResolvedValue([]);
});

afterEach(() => {
  cleanup();
});

function optionTexts(): string[] {
  return screen.queryAllByRole("option").map((el) => el.textContent ?? "");
}

describe("TagInput WordPress 风格联想", () => {
  it("聚焦时展示热门标签，最多 8 个，点击添加并清空输入", async () => {
    mocks.fetchPopularTags.mockResolvedValue([
      "数学",
      "语文",
      "英语",
      "物理",
      "化学",
      "历史",
      "地理",
      "生物",
      "体育",
    ]);
    const onChange = vi.fn();
    render(<TagInput tags={[]} onChange={onChange} />);
    const input = screen.getByRole("combobox");

    fireEvent.focus(input);
    await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(8));
    expect(mocks.fetchPopularTags).toHaveBeenCalledWith("en");
    expect(screen.getByText("Popular tags")).toBeTruthy();
    expect(optionTexts()).not.toContain("体育");

    fireEvent.click(screen.getByRole("option", { name: "数学" }));
    expect(onChange).toHaveBeenCalledWith(["数学"]);
    expect((input as HTMLInputElement).value).toBe("");
  });

  it("输入时按包含匹配过滤、前缀优先并排除已选", async () => {
    mocks.fetchPopularTags.mockResolvedValue(["高等数学", "语文", "数学"]);
    render(<TagInput tags={["语文"]} onChange={() => {}} />);
    const input = screen.getByRole("combobox");

    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "数" } });
    await waitFor(() => expect(optionTexts()).toEqual(["数学", "高等数学"]));
  });

  it("键盘上下选择并用 Enter 添加候选", async () => {
    mocks.fetchPopularTags.mockResolvedValue(["数学", "语文"]);
    const onChange = vi.fn();
    render(<TagInput tags={[]} onChange={onChange} />);
    const input = screen.getByRole("combobox");

    fireEvent.focus(input);
    await screen.findByRole("option", { name: "数学" });
    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith(["数学"]);
  });

  it("Tab 接受高亮候选，Esc 关闭候选面板", async () => {
    mocks.fetchPopularTags.mockResolvedValue(["数学", "语文"]);
    const onChange = vi.fn();
    render(<TagInput tags={[]} onChange={onChange} />);
    const input = screen.getByRole("combobox");

    fireEvent.focus(input);
    await screen.findByRole("option", { name: "数学" });
    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "Tab" });
    expect(onChange).toHaveBeenCalledWith(["语文"]);

    fireEvent.focus(input);
    await screen.findByRole("option", { name: "数学" });
    fireEvent.keyDown(input, { key: "Escape" });
    expect(screen.queryByRole("option")).toBeNull();
  });

  it("候选项不进入 Tab 顺序，Esc 关闭后按方向键可直接高亮首个候选", async () => {
    mocks.fetchPopularTags.mockResolvedValue(["数学", "语文"]);
    render(<TagInput tags={[]} onChange={() => {}} />);
    const input = screen.getByRole("combobox");

    fireEvent.focus(input);
    const first = await screen.findByRole("option", { name: "数学" });
    expect(first.getAttribute("tabindex")).toBe("-1");

    fireEvent.keyDown(input, { key: "Escape" });
    expect(screen.queryByRole("option")).toBeNull();

    fireEvent.keyDown(input, { key: "ArrowDown" });
    const reopened = await screen.findByRole("option", { name: "数学" });
    expect(reopened.getAttribute("aria-selected")).toBe("true");
  });

  it("无高亮候选时 Enter/逗号按原逻辑添加输入内容", () => {
    const onChange = vi.fn();
    render(<TagInput tags={[]} onChange={onChange} />);
    const input = screen.getByRole("combobox");

    fireEvent.change(input, { target: { value: "新标签" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith(["新标签"]);
  });

  it("IME 组合输入期间不误触发添加", () => {
    const onChange = vi.fn();
    render(<TagInput tags={[]} onChange={onChange} />);
    const input = screen.getByRole("combobox");

    fireEvent.change(input, { target: { value: "shuxue" } });
    fireEvent.keyDown(input, { key: "Enter", isComposing: true });
    expect(onChange).not.toHaveBeenCalled();
  });

  it("达到 maxTags 上限时不再展示候选，也不超过上限", async () => {
    mocks.fetchPopularTags.mockResolvedValue(["数学", "语文"]);
    const nineTags = Array.from({ length: 9 }, (_, i) => `tag${i}`);
    const onChange = vi.fn();
    const { rerender } = render(<TagInput tags={nineTags} onChange={onChange} maxTags={10} />);
    let input = screen.getByRole("combobox");

    fireEvent.focus(input);
    fireEvent.click(await screen.findByRole("option", { name: "数学" }));
    expect(onChange).toHaveBeenCalledWith([...nineTags, "数学"]);

    const tenTags = Array.from({ length: 10 }, (_, i) => `tag${i}`);
    rerender(<TagInput tags={tenTags} onChange={onChange} maxTags={10} />);
    input = screen.getByRole("combobox");
    fireEvent.focus(input);
    await new Promise((r) => setTimeout(r, 20));
    expect(screen.queryAllByRole("option")).toHaveLength(0);
  });

  it("接口失败时静默降级，不影响手动输入", async () => {
    mocks.fetchPopularTags.mockRejectedValue(new Error("network"));
    const onChange = vi.fn();
    render(<TagInput tags={[]} onChange={onChange} />);
    const input = screen.getByRole("combobox");

    fireEvent.focus(input);
    await waitFor(() => expect(mocks.fetchPopularTags).toHaveBeenCalledTimes(1));
    await new Promise((r) => setTimeout(r, 20));
    expect(screen.queryAllByRole("option")).toHaveLength(0);

    fireEvent.change(input, { target: { value: "手动标签" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith(["手动标签"]);
  });

  it("空输入 Backspace 删除最后一个标签", () => {
    const onChange = vi.fn();
    render(<TagInput tags={["数学", "语文"]} onChange={onChange} />);
    const input = screen.getByRole("combobox");

    fireEvent.keyDown(input, { key: "Backspace" });
    expect(onChange).toHaveBeenCalledWith(["数学"]);
  });
});
