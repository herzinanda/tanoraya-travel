import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Tanoraya Travel. We are here to help you plan your perfect trip to Indonesia and Southeast Asia.',
}

import ContactInfo from '@/component/main/contact/ContactInfo'
import ContactSection from '@/component/main/contact/ContactSection'
import MapSection from '@/component/main/contact/MapSection'
import Breadcrumbs from '@/component/main/shared/Breadcrumbs'
import { getContactPage, getSiteSettings } from '@/data/loader'
import { resolveBreadcrumbImage } from '@/utils/breadcrumb-image'
import React from 'react'

const breadcrumbData = {
  pageTitle: "Contact Us",
  items: [
    { label: "Home", href: "/" },
    { label: "Contact Us", href: "/contact" },
  ]
}

const Contact = async () => {
  const [settingsRes, contactPageRes] = await Promise.all([
    getSiteSettings().catch(() => null),
    getContactPage().catch(() => null),
  ])
  const settings = settingsRes?.data
  const contactPage = contactPageRes?.data

  return (
    <>
        <Breadcrumbs
          pageTitle={breadcrumbData.pageTitle}
          bgImage={resolveBreadcrumbImage(contactPage?.breadcrumbImage?.url, settings?.defaultBreadcrumbImage?.url)}
          items={breadcrumbData.items}
        />
        <ContactInfo address={settings?.address} phone={settings?.phone} email={settings?.email} />
        <ContactSection
          phone={settings?.phone}
          subtitle={contactPage?.subtitle}
          title={contactPage?.title}
          thumbnailUrl={contactPage?.thumbnailImage?.url}
          formTitle={contactPage?.formTitle}
          formDescription={contactPage?.formDescription}
        />
        <MapSection embedUrl={settings?.googleMapsEmbedUrl} />
    </>
  )
}

export default Contact