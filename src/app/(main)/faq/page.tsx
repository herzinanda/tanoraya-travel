import { Metadata } from 'next'
import FAQSection, { FAQItem } from "@/component/main/faq/FAQSection";
import Breadcrumbs from "@/component/main/shared/Breadcrumbs";
import { getFAQs, getFAQPage, getSiteSettings } from '@/data/loader';
import { resolveBreadcrumbImage } from '@/utils/breadcrumb-image';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Find answers to frequently asked questions about Tanoraya Travel tour packages, booking process, payments, and travel policies.',
}

export default async function FAQPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let faqs: FAQItem[] = []
  try {
    const res = await getFAQs()
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    faqs = (res?.data ?? []).map((item: any) => ({
      id: item.documentId || String(item.id),
      question: item.question ?? '',
      answer: item.answer ?? '',
      category: item.category,
    }))
  } catch {}

  const [faqPageRes, settingsRes] = await Promise.all([
    getFAQPage().catch(() => null),
    getSiteSettings().catch(() => null),
  ])
  const faqPage = faqPageRes?.data
  const settings = settingsRes?.data

  return (
    <>
      <Breadcrumbs
        pageTitle="Frequently Asked Questions"
        bgImage={resolveBreadcrumbImage(faqPage?.breadcrumbImage?.url, settings?.defaultBreadcrumbImage?.url)}
        items={[
          { label: 'Home', href: '/' },
          { label: 'FAQ', href: '/faq' },
        ]}
      />
      <FAQSection faqs={faqs} />
    </>
  );
}
