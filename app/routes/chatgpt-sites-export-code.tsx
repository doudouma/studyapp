import { createFileRoute } from "@tanstack/react-router";
import { GuideLanding } from "~/components/GuideLanding";
import { getGuide } from "~/features/guides/content";
import { buildGuideHead } from "~/features/guides/head";

const guide = getGuide("/chatgpt-sites-export-code");

export const Route = createFileRoute("/chatgpt-sites-export-code")({
  head: () => buildGuideHead(guide),
  component: () => <GuideLanding guide={guide} />,
});
