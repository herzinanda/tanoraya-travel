import { Metadata } from 'next'
import NewsClassicsSection from '@/component/main/articles/NewsClassicsSection'
import Breadcrumbs from '@/component/main/shared/Breadcrumbs'
import { getBlogPage, getSiteSettings } from '@/data/loader'
import { resolveBreadcrumbImage } from '@/utils/breadcrumb-image'

export async function generateMetadata(): Promise<Metadata> {
  try {
    const res = await getBlogPage()
    const data = res?.data
    if (!data) return { title: 'Travel Blog | Tanoraya Travel' }
    return {
      title: `${data.title ?? 'Travel Blog'} | Tanoraya Travel`,
      description: data.description ?? 'Explore travel tips, destination guides, and inspiring stories from Tanoraya Travel.',
    }
  } catch {
    return { title: 'Travel Blog | Tanoraya Travel' }
  }
}

export default async function Articles({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>
}) {
  const { page } = await searchParams
  const currentPage = Math.max(1, Number(page ?? 1))

  let pageTitle = 'Travel Blog'
  let bgImage = resolveBreadcrumbImage()

  try {
    const [blogPageRes, settingsRes] = await Promise.all([
      getBlogPage().catch(() => null),
      getSiteSettings().catch(() => null),
    ])
    const data = blogPageRes?.data
    if (data?.title) pageTitle = data.title
    bgImage = resolveBreadcrumbImage(data?.breadcrumbImage?.url, settingsRes?.data?.defaultBreadcrumbImage?.url)
  } catch {}

  return (
    <>
      <Breadcrumbs
        pageTitle={pageTitle}
        bgImage={bgImage}
        items={[
          { label: 'Home', href: '/' },
          { label: pageTitle, href: '/articles' },
        ]}
      />
      <NewsClassicsSection page={currentPage} />
    </>
  )
}
