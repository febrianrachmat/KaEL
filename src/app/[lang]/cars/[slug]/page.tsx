import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getVehicleBySlug, vehicles } from "@/data/vehicles";
import { formatRupiah } from "@/lib/formatCurrency";
import { vehicleDisplayName } from "@/lib/whatsapp";
import { dictionaries } from "@/i18n/dictionary";
import { resolveLocale } from "@/i18n/metadata";
import { ogLocale, pageAlternates } from "@/i18n/paths";
import { Container } from "@/components/ui/Container";
import { VehicleDetail } from "@/components/vehicles/VehicleDetail";
import { JsonLd } from "@/components/seo/JsonLd";
import { vehicleBreadcrumbJsonLd, vehicleJsonLd } from "@/lib/structuredData";

export function generateStaticParams() {
  return vehicles.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/cars/[slug]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const t = dictionaries[locale];
  const vehicle = getVehicleBySlug(slug);
  if (!vehicle) return { title: t.notFound.title };
  const name = vehicleDisplayName(vehicle);
  const price = vehicle.status === "sold" ? t.vehicle.status.sold : formatRupiah(vehicle.price, t.vehicle.priceOnRequest);
  const description = t.seo.car(name, price, vehicle.description[locale]);
  const alternates = pageAlternates(`/cars/${vehicle.slug}`, locale);
  return {
    title: name,
    description,
    alternates,
    openGraph: {
      title: `${name} · KaEL Motors`,
      description,
      type: "website",
      url: alternates.canonical,
      siteName: "KaEL Motors",
      locale: ogLocale[locale],
    },
  };
}

/**
 * The slug is read inside a Suspense boundary so the page shell can be shared
 * across links (instant navigations). Every slug is still prerendered at build.
 */
export default function CarPage({ params }: PageProps<"/[lang]/cars/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <CarContent params={params} />
    </Suspense>
  );
}

async function CarContent({ params }: { params: PageProps<"/[lang]/cars/[slug]">["params"] }) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);
  if (!vehicle) notFound();
  const listing = vehicleJsonLd(vehicle, locale);
  return (
    <>
      <JsonLd data={vehicleBreadcrumbJsonLd(vehicle, locale)} />
      {listing && <JsonLd data={listing} />}
      <VehicleDetail vehicle={vehicle} />
    </>
  );
}

function DetailSkeleton() {
  return (
    <Container aria-hidden className="pb-24 pt-[calc(var(--nav-height)+2rem)] sm:pt-[calc(var(--nav-height)+3rem)]">
      <div className="h-3 w-64 bg-graphite" />
      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <div className="aspect-[16/10] animate-pulse bg-graphite" />
          <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="aspect-[16/10] bg-graphite" />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-5 lg:col-span-5">
          <div className="h-3 w-24 bg-graphite" />
          <div className="h-14 w-3/4 bg-graphite" />
          <div className="h-5 w-1/3 bg-graphite" />
          <div className="mt-6 h-24 w-full bg-graphite/60" />
          <div className="mt-6 h-14 w-full bg-graphite" />
        </div>
      </div>
    </Container>
  );
}
