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

describe("TagInput 热门标签快捷按钮", () => {
  it("展示热门标签并点击添加", async () => {
    mocks.fetchPopularTags.mockResolvedValue(["数学", "语文"]);
    const onChange = vi.fn();
    render(<TagInput tags={[]} onChange={onChange} />);

    const mathBtn = await screen.findByRole("button", { name: "数学" });
    expect(screen.getByText("Popular tags")).toBeTruthy();
    expect(screen.getByRole("button", { name: "语文" })).toBeTruthy();

    fireEvent.click(mathBtn);
    expect(onChange).toHaveBeenCalledWith(["数学"]);
  });

  it("排除已选标签（大小写不敏感）", async () => {
    mocks.fetchPopularTags.mockResolvedValue(["math", "物理"]);
    render(<TagInput tags={["Math"]} onChange={() => {}} />);

    expect(await screen.findByRole("button", { name: "物理" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: /^math$/i })).toBeNull();
  });

  it("达到 maxTags 上限时隐藏快捷按钮", async () => {
    mocks.fetchPopularTags.mockResolvedValue(["数学"]);
    const tenTags = Array.from({ length: 10 }, (_, i) => `tag${i}`);
    render(<TagInput tags={tenTags} onChange={() => {}} />);

    await waitFor(() => expect(mocks.fetchPopularTags).toHaveBeenCalledTimes(1));
    await new Promise((r) => setTimeout(r, 20));
    expect(screen.queryByText("Popular tags")).toBeNull();
    expect(screen.queryByRole("button", { name: "数学" })).toBeNull();
  });

  it("达到上限前点击快捷标签不会超过 maxTags", async () => {
    mocks.fetchPopularTags.mockResolvedValue(["数学", "语文"]);
    const nineTags = Array.from({ length: 9 }, (_, i) => `tag${i}`);
    const onChange = vi.fn();
    render(<TagInput tags={nineTags} onChange={onChange} maxTags={10} />);

    fireEvent.click(await screen.findByRole("button", { name: "数学" }));
    expect(onChange).toHaveBeenCalledWith([...nineTags, "数学"]);
  });

  it("排除已选标签后仍能补足到 20 个快捷按钮", async () => {
    const manyTags = Array.from({ length: 25 }, (_, i) => `tag${i}`);
    mocks.fetchPopularTags.mockResolvedValue(manyTags);
    render(<TagInput tags={["tag0", "tag1"]} onChange={() => {}} />);

    expect(await screen.findByRole("button", { name: "tag21" })).toBeTruthy();
    expect(screen.getAllByRole("button", { name: /^tag\d+$/ })).toHaveLength(20);
  });

  it("接口失败时静默隐藏，不影响原有输入", async () => {
    mocks.fetchPopularTags.mockRejectedValue(new Error("network"));
    render(<TagInput tags={[]} onChange={() => {}} />);

    await waitFor(() => expect(mocks.fetchPopularTags).toHaveBeenCalledTimes(1));
    await new Promise((r) => setTimeout(r, 20));
    expect(screen.queryByText("Popular tags")).toBeNull();
  });
});
