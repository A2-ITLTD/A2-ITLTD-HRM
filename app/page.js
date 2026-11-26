import StatsSection from "@/components/about-page-compoent/StatsSection";
import Banner from "@/components/home-page-components/Banner";
import ClientShowcase from "@/components/home-page-components/ClientShowcase";
import ContactInvitation from "@/components/home-page-components/ContactInvitation";

import FeaturedWork from "@/components/home-page-components/FeaturedWork";
import GlobalReach from "@/components/home-page-components/GlobalReach";
import HowWeWork from "@/components/home-page-components/HowWeWork";
import LaunchCTA from "@/components/home-page-components/LaunchCTA";
import TechStack from "@/components/home-page-components/TechStack";
import ServiceCapabilities from "@/components/home-page-components/ServiceCapabilities";
import PackagesSection from "@/components/home-page-components/PackagesSection";
import WhoRWe from "@/components/home-page-components/WhoRWe";
import WhyChooseUs from "@/components/home-page-components/WhyChooseUs";
import Image from "next/image";
import React from "react";
import {
  fetchSiteSettings,
  SITE_BASE_URL,
} from "@/lib/api/siteSettings";

// 🔹 SEO metadata for Home Page (site name/url/logo come from dashboard settings)
export async function generateMetadata() {
  const s = await fetchSiteSettings();
  const title = `${s.siteName} | IT Services, Web & eCommerce & Digital Solutions`;

  return {
    title,
    description:
      s.description ||
      "A2IT Ltd provides professional IT services including web development, mobile apps, UI/UX design, eCommerce solutions, Shopify, Amazon & eBay services, SEO, and digital marketing.",
    keywords: [
      s.siteName,
      "IT Services",
      "Web Development",
      "Mobile App Development",
      "UI/UX Design",
      "eCommerce Solutions",
      "Shopify",
      "Amazon",
      "eBay",
      "SEO",
      "Digital Marketing",
      "ERP Solutions",
      "Hosting",
    ],
    alternates: {
      canonical: SITE_BASE_URL,
    },
    openGraph: {
      title,
      description:
        s.description ||
        "Discover our expertise in IT services, web & mobile development, eCommerce, digital marketing, and marketplace solutions including Shopify, Amazon, and eBay.",
      url: SITE_BASE_URL,
      siteName: s.siteName,
      images: [
        {
          url: s.logo || "/logo/A2ITLogo.png",
          width: 1200,
          height: 630,
          alt: `${s.siteName} - IT Services and Digital Solutions`,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description:
        s.description ||
        "A2IT Ltd offers professional IT services including web development, mobile apps, UI/UX, eCommerce, Shopify, Amazon, eBay, SEO, and digital marketing.",
      images: [s.logo || "/logo/A2ITLogo.png"],
    },
  };
}

export default async function Home() {
  const s = await fetchSiteSettings();
  const sameAs = [
    s.social?.facebook,
    s.social?.linkedin,
    s.social?.twitter,
    s.social?.instagram,
    s.social?.youtube,
  ].filter(Boolean);

  return (
    <>
      <div className="relative">
        <Banner />
        <div aria-hidden="true" className="hidden h-[12vh] min-h-20 lg:block" />
        <div id="home-content">
          <StatsSection />
        </div>
      </div>
      <div>
        <ClientShowcase />
        <div className="relative isolate">
          <div className="relative z-0 lg:sticky lg:top-0">
            <LaunchCTA
              label="A2IT partnership"
              title="Let’s turn your next challenge into progress."
              description="Whether you’re starting fresh or improving an existing platform, we’ll help you shape a clear, practical path forward."
              buttonText="Talk to our team"
            />
          </div>
          <div className="relative z-10">
            <ServiceCapabilities />
          </div>
        </div>
        <FeaturedWork />
        <TechStack />
        <LaunchCTA
          label="Your next chapter starts here"
          title="Let’s shape the right technology for what comes next."
          description="Share where you want to go. We’ll help you find the right tools, team, and next step to get there."
          buttonText="Start a conversation"
        />
        <WhoRWe />
        <WhyChooseUs />
        <HowWeWork />
        <LaunchCTA />
        <GlobalReach />
        <PackagesSection />
        <ContactInvitation
          email={s.email}
          phone={s.phone}
          address={s.address}
          social={s.social}
          latitude={s.latitude}
          longitude={s.longitude}
        />
      </div>

      {/* 🔹 Schema Markup for Home Page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: s.siteName,
            url: SITE_BASE_URL,
            logo: s.logo,
            sameAs,
            description: s.description,
            contactPoint: [
              {
                "@type": "ContactPoint",
                contactType: "customer support",
                telephone: s.phone,
                email: s.email,
                areaServed: "Worldwide",
              },
            ],
          }),
        }}
      />
    </>
  );
}
