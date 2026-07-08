import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://nestiva.app';

export function constructMetadata({
  title = 'Nestiva — Neo-Minimal Luxury Relocation OS',
  description = 'The ultimate relocation platform combining jobs, luxury stays, roommate matching, food messes, and budgeting into one continuous journey.',
  image = '/og-image.jpg',
  noIndex = false,
}: {
  title?: string;
  description?: string;
  image?: string;
  noIndex?: boolean;
} = {}): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: BASE_URL,
      siteName: 'Nestiva',
      images: [
        {
          url: image.startsWith('http') ? image : `${BASE_URL}${image}`,
        },
      ],
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image.startsWith('http') ? image : `${BASE_URL}${image}`],
    },
    metadataBase: new URL(BASE_URL),
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
}
