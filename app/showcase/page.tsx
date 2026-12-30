import Link from "next/link";
import ContactForm from "../components/ContactForm";
import SpotlightCard from "../components/SpotlightCard";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

export default function ShowcasePage() {
  return (
    <main className="mx-auto max-w-5xl space-y-12 px-6 py-16">
      <div className="flex items-center justify-between">
        <div>
          <Badge className="text-[var(--accent)]">Sandbox</Badge>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            Component Showcase
          </h1>
        </div>
        <Link
          href="/"
          className="rounded-lg border border-[#262626] bg-[#141414] px-4 py-2 text-sm text-[#f5f5f5] transition hover:border-[var(--accent)]"
        >
          Home
        </Link>
      </div>

      <section className="grid gap-5 sm:grid-cols-2">
        <Card className="space-y-4">
          <h2 className="text-base font-semibold">Buttons & Badges</h2>
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Badge>Default</Badge>
            <Badge className="text-[var(--accent)]">Accent</Badge>
          </div>
        </Card>

        <SpotlightCard>
          <h2 className="text-base font-semibold">SpotlightCard</h2>
          <p className="mt-2 text-sm text-[#a3a3a3]">
            Move your cursor across this card to see the accent glow follow.
          </p>
        </SpotlightCard>
      </section>

      <section className="max-w-lg space-y-3">
        <h2 className="text-base font-semibold">Contact Form Demo</h2>
        <ContactForm />
      </section>
    </main>
  );
}