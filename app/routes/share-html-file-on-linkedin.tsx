import { createFileRoute } from "@tanstack/react-router";
import { GuideLanding } from "~/components/GuideLanding";
import { getGuide } from "~/features/guides/content";
import { buildGuideHead } from "~/features/guides/head";

const guide = getGuide("/share-html-file-on-linkedin");

export const Route = createFileRoute("/share-html-file-on-linkedin")({
  head: () => buildGuideHead(guide),
  component: () => <GuideLanding guide={guide} />,
});
