import { createFileRoute } from "@tanstack/react-router";
import { GuideLanding } from "~/components/GuideLanding";
import { getGuide } from "~/features/guides/content";
import { buildGuideHead } from "~/features/guides/head";

const guide = getGuide("/lost-dog-poster-in-spanish");

export const Route = createFileRoute("/lost-dog-poster-in-spanish")({
  head: () => buildGuideHead(guide),
  component: () => <GuideLanding guide={guide} />,
});
