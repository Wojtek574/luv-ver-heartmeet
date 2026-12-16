import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "../components/landing-page";

const title = "Luv-ver — Nowa znajomość zaczyna się od cześć";
const description = "Daj szansę nowej znajomości. Poznawaj, rozmawiaj i odkrywaj możliwości w swoim tempie. Miejsce dla osób pełnoletnich.";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title }, { name: "description", content: description },
    { property: "og:title", content: title }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  return <LandingPage />;
}
