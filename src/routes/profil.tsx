import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "../components/landing-page";

const title = "Luv-ver — Poznaj kogoś nowego";
const description = "Zacznij od zwykłego cześć i daj szansę nowej znajomości. Bez presji, w swoim tempie. Strona dla osób pełnoletnich.";

export const Route = createFileRoute("/profil")({
  head: () => ({ meta: [
    { title }, { name: "description", content: description },
    { property: "og:title", content: title }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ProfileLanding,
});

function ProfileLanding() {
  return <LandingPage />;
}
