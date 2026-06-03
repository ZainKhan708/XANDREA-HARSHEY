import type { Metadata } from "next";
import StaticHtmlPage from "@/components/StaticHtmlPage";

export const metadata: Metadata = {
  title: "Leadership Team | Xandrea Harshey Services Inc.",
  description:
    "Meet the leadership team guiding Xandrea Harshey Services Inc. across construction, facility services, trade, and strategic ventures.",
};

export default function TeamPage() {
  return <StaticHtmlPage filePath="team.html" />;
}
