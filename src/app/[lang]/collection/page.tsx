import type { Metadata } from "next";
import { pageMetadata, resolveLocale } from "@/i18n/metadata";
import { Suspense } from "react";
import { Container } from "@/components/ui/Container";
import { CollectionHeader } from "@/components/vehicles/CollectionHeader";
import { CollectionFallback, CollectionView } from "@/components/vehicles/CollectionView";

export async function generateMetadata({ params }: PageProps<"/[lang]/collection">): Promise<Metadata> {
  return pageMetadata(await resolveLocale(params), "collection", "/collection");
}

export default function CollectionPage() {
  return (
    <>
      <CollectionHeader />
      <Container className="py-14 sm:py-20">
        <Suspense fallback={<CollectionFallback />}>
          <CollectionView />
        </Suspense>
      </Container>
    </>
  );
}
