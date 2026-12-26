import { createFileRoute } from "@tanstack/react-router";
import { GuideLanding } from "~/components/GuideLanding";
import { getGuide } from "~/features/guides/content";
import { buildGuideHead } from "~/features/guides/head";

const guide = getGuide("/one-time-view-html-link");

export const Route = createFileRoute("/one-time-view-html-link")({
  head: () => buildGuideHead(guide),
  component: () => <GuideLanding guide={guide} />,
});
