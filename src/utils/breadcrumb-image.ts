import { getStrapiMedia } from "@/component/main/home/StrapiImage";

const FALLBACK_BREADCRUMB_IMAGE = "/img/breadcrumb/breadcrumb.jpg";

export function resolveBreadcrumbImage(
  pageImageUrl?: string | null,
  defaultImageUrl?: string | null
) {
  return (
    getStrapiMedia(pageImageUrl ?? null) ??
    getStrapiMedia(defaultImageUrl ?? null) ??
    FALLBACK_BREADCRUMB_IMAGE
  );
}
