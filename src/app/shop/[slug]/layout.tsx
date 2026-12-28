import type { Metadata } from 'next'
import { supabase } from '../../../../lib/supabase'

const SITE = 'https://www.cane-compass.co.uk'

async function getProduct(slug: string) {
  const { data: rum } = await supabase
    .from('rums')
    .select('name, island, flavours, alt_text, description, seo_description, brand, sku, price_pence, stock_quantity, slug')
    .eq('slug', slug)
    .maybeSingle()

  if (rum) {
    return {
      name: rum.name,
      description: rum.seo_description || rum.description || '',
      image: rum.sku ? `/rum/${rum.sku}.webp` : null,
      alt: rum.alt_text || rum.name,
      brand: rum.brand,
      sku: rum.sku,
      price_pence: rum.price_pence,
      stock_quantity: rum.stock_quantity,
      slug: rum.slug,
    }
  }

  const { data: gift } = await supabase
    .from('shop_products')
    .select('name, description, seo_description, sku, price_pence, stock_quantity, slug, image_url')
    .eq('slug', slug)
    .maybeSingle()

  if (gift) {
    return {
      name: gift.name,
      description: gift.seo_description || gift.description || '',
      image:
        gift.image_url && (gift.image_url.startsWith('http') || gift.image_url.startsWith('/'))
          ? gift.image_url
          : null,
      alt: gift.name,
      brand: 'Cane Compass',
      sku: gift.sku,
      price_pence: gift.price_pence,
      stock_quantity: gift.stock_quantity,
      slug: gift.slug,
    }
  }

  return null
}

function absoluteImage(image: string | null) {
  if (!image) return undefined
  return image.startsWith('http') ? image : `${SITE}${image.startsWith('/') ? '' : '/'}${image}`
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params
  const product = await getProduct(slug)

  if (!product) {
    return { title: 'Rum Not Found' }
  }

  const title = `${product.name} | Buy Online UK`
  const url = `${SITE}/shop/${product.slug}`
  const image = absoluteImage(product.image)

  return {
    title,
    description: product.description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: product.description,
      url,
      siteName: 'Cane Compass',
      type: 'website',
      images: image ? [{ url: image, alt: product.alt }] : undefined,
    },
  }
}

export default async function ProductLayout(
  { children, params }: { children: React.ReactNode, params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const product = await getProduct(slug)

  const jsonLd = product
    ? {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.description,
        image: absoluteImage(product.image),
        sku: product.sku || undefined,
        brand: product.brand
          ? { '@type': 'Brand', name: product.brand }
          : undefined,
        offers: {
          '@type': 'Offer',
          url: `${SITE}/shop/${product.slug}`,
          priceCurrency: 'GBP',
          price: (product.price_pence / 100).toFixed(2),
          availability:
            product.stock_quantity > 0
              ? 'https://schema.org/InStock'
              : 'https://schema.org/OutOfStock',
          itemCondition: 'https://schema.org/NewCondition',
          shippingDetails: {
            '@type': 'OfferShippingDetails',
            shippingRate: {
              '@type': 'MonetaryAmount',
              value: '5.95',
              currency: 'GBP',
            },
            shippingDestination: {
              '@type': 'DefinedRegion',
              addressCountry: 'GB',
            },
            deliveryTime: {
              '@type': 'ShippingDeliveryTime',
              handlingTime: {
                '@type': 'QuantitativeValue',
                minValue: 2,
                maxValue: 3,
                unitCode: 'DAY',
              },
              transitTime: {
                '@type': 'QuantitativeValue',
                minValue: 2,
                maxValue: 3,
                unitCode: 'DAY',
              },
            },
          },
          hasMerchantReturnPolicy: {
            '@type': 'MerchantReturnPolicy',
            applicableCountry: 'GB',
            returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
            merchantReturnDays: 14,
            returnMethod: 'https://schema.org/ReturnByMail',
            returnFees: 'https://schema.org/ReturnShippingFees',
          },
        },
      }
    : null

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      {children}
    </>
  )
}