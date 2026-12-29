import type { Metadata } from "next";
import "./globals.css";
import { GlobalLoader } from "@/components/global-loader";
import "./neu.css";
import "./neu-app.css";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  metadataBase: new URL("https://at-taheel-academy.netlify.app"),
  title: "At Taheel Academy | ইলমুস সরফ কোর্স - Online Arabic Learning Platform",
  description:
    "At Taheel Academy offers online Ilmus Sarf course with live support, structured Arabic grammar lessons, and Zoom classes. Learn Arabic language from Bangladesh with expert instructors.",
  keywords: [
    "At Taheel Academy",
    "At-Taheel Academy",
    "Taheel Academy",
    "আত তাহীল একাডেমি",
    "আত-তাহীল একাডেমি",
    "Arabic Learning Academy",
    "Arabic Grammar Course",
    "Ilmus Sarf Course",
    "Arabic Language Learning Bangladesh",
    "Online Arabic Education",
    "ইলমুস সরফ",
    "Arabic Language Education",
  ],
  authors: [{ name: "At Taheel Academy" }],
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "At Taheel Academy | ইলমুস সরফ কোর্স",
    description:
      "Online Ilmus Sarf course with live support and structured Arabic grammar lessons. Learn Arabic from Bangladesh.",
    url: "https://at-taheel-academy.netlify.app",
    siteName: "At Taheel Academy",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1024,
        height: 1024,
        alt: "At Taheel Academy Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "At Taheel Academy | ইলমুস সরফ কোর্স",
    description:
      "Online Ilmus Sarf course with live support and structured Arabic grammar lessons.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700;800;900&family=Inter:wght@500;600;700;800;900&family=Noto+Naskh+Arabic:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://at-taheel-academy.netlify.app/#organization",
                  name: "At Taheel Academy",
                  alternateName: [
                    "At-Taheel Academy",
                    "Taheel Academy",
                    "আত তাহীল একাডেমি",
                  ],
                  url: "https://at-taheel-academy.netlify.app",
                  logo: {
                    "@type": "ImageObject",
                    url: "https://at-taheel-academy.netlify.app/logo.png",
                    width: 1024,
                    height: 1024,
                  },
                  email: "attaheelacademy@gmail.com",
                  description:
                    "Online Arabic Learning Platform offering Ilmus Sarf course for Bangla-speaking learners.",
                },
                {
                  "@type": "EducationalOrganization",
                  "@id": "https://at-taheel-academy.netlify.app/#educational-organization",
                  name: "At Taheel Academy",
                  url: "https://at-taheel-academy.netlify.app",
                  description:
                    "Online Arabic Language Learning Academy specializing in Ilmus Sarf (Arabic Grammar) courses.",
                  areaServed: {
                    "@type": "Country",
                    name: "Bangladesh",
                  },
                },
                {
                  "@type": "Course",
                  "@id": "https://at-taheel-academy.netlify.app/#course-ilmus-sarf",
                  name: "Ilmus Sarf - Arabic Grammar Course",
                  description:
                    "Comprehensive online Ilmus Sarf course with live Zoom classes, structured curriculum, and expert instruction for Bangla-speaking Arabic learners.",
                  provider: {
                    "@id": "https://at-taheel-academy.netlify.app/#educational-organization",
                  },
                  courseCode: "SARF-101",
                  educationalLevel: "Beginner to Intermediate",
                  inLanguage: ["bn", "ar"],
                  teaches: {
                    "@type": "Thing",
                    name: "Arabic Grammar (Ilmus Sarf)",
                  },
                },
                {
                  "@type": "WebSite",
                  "@id": "https://at-taheel-academy.netlify.app/#website",
                  url: "https://at-taheel-academy.netlify.app",
                  name: "At Taheel Academy",
                  description:
                    "Online Arabic Learning Platform - Ilmus Sarf Course",
                  publisher: {
                    "@id": "https://at-taheel-academy.netlify.app/#organization",
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        {children}
        <Toaster />
        <GlobalLoader />
      </body>
    </html>
  );
}
