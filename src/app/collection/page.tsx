import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/ui/Container";
import { CollectionHeader } from "@/components/vehicles/CollectionHeader";
import { CollectionFallback, CollectionView } from "@/components/vehicles/CollectionView";

export const metadata: Metadata = {
  title: "Collection",
  description: "Discover vehicles selected for every kind of journey, from daily cars to classics and luxury automobiles.",
};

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
