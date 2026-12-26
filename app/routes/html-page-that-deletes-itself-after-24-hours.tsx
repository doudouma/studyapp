import { createFileRoute } from "@tanstack/react-router";
import { GuideLanding } from "~/components/GuideLanding";
import { getGuide } from "~/features/guides/content";
import { buildGuideHead } from "~/features/guides/head";

const guide = getGuide("/html-page-that-deletes-itself-after-24-hours");

export const Route = createFileRoute("/html-page-that-deletes-itself-after-24-hours")({
  head: () => buildGuideHead(guide),
  component: () => <GuideLanding guide={guide} />,
});
