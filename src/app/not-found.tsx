import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[80dvh] flex-col items-start justify-center pt-[var(--nav-height)]">
      <p className="eyebrow">404</p>
      <h1 className="headline mt-6 text-5xl text-ivory sm:text-7xl">This road ends here.</h1>
      <p className="mt-6 max-w-md text-ivory/60">
        The page you are looking for does not exist, or the car has moved on.
      </p>
      <Link
        href="/collection"
        className="mt-10 inline-flex h-12 items-center border border-ivory/25 px-7 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ivory transition-colors hover:border-gold hover:text-gold"
      >
        Explore the collection
      </Link>
    </Container>
  );
}
