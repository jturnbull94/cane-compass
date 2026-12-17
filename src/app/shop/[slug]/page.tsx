'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { supabase } from '../../../../lib/supabase'

const PHOTO_EXTS = ['jpg', 'png', 'avif', 'webp']

export default function ProductPage() {
  const params = useParams()
  const slug = String(params.slug || '')

  const [product, setProduct] = useState<any>(null)
  const [isGift, setIsGift] = useState(false)
  const [loading, setLoading] = useState(true)
  const [extIndex, setExtIndex] = useState(0)
  const [imgFailed, setImgFailed] = useState(false)
  const [justAdded, setJustAdded] = useState(false)

  useEffect(() => {
    async function load() {
      const { data: rum } = await supabase
        .from('rums')
        .select('*')
        .eq('slug', slug)
        .eq('is_active', true)
        .maybeSingle()

      if (rum) {
        setProduct(rum)
        setIsGift(false)
        setLoading(false)
        return
      }

      const { data: gift } = await supabase
        .from('shop_products')
        .select('*')
        .eq('slug', slug)
        .eq('is_active', true)
        .maybeSingle()

      if (gift) {
        setProduct(gift)
        setIsGift(true)
      }
      setLoading(false)
    }
    load()
  }, [slug])

  function addToBasket() {
    if (!product) return
    const key = isGift ? `gift-${product.id}` : `rum-${product.id}`
    const saved = localStorage.getItem('cane-compass-basket')
    const basket: string[] = saved ? JSON.parse(saved) : []
    const next = [...basket, key]
    localStorage.setItem('cane-compass-basket', JSON.stringify(next))
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 2000)
  }

  if (loading) return <p>Loading...</p>
  if (!product) return (
    <div>
      <h1 style={{ fontSize: 36 }}>Product not found</h1>
      <p><a href="/shop" style={{ color: '#142733', fontWeight: 700 }}>← Back to shop</a></p>
    </div>
  )

  const price = isGift
    ? (product.price_pence ? Number(product.price_pence) / 100 : 0)
    : Number(product.price) || 0
  const inStock = (product.stock_quantity || 0) > 0
  const imageSrc = isGift
    ? product.image_url
    : `/rum/${product.sku}.${PHOTO_EXTS[extIndex]}`

  return (
    <div>
      <p><a href="/shop" style={{ color: '#A97B3F', fontWeight: 700 }}>← Back to shop</a></p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32, marginTop: 20 }}>
        <div style={{ background: '#fff', borderRadius: 12, padding: 24, textAlign: 'center' }}>
          {imageSrc && !imgFailed ? (
            <img
              src={imageSrc}
              alt={product.alt_text || product.name}
              style={{ width: '100%', maxHeight: 520, objectFit: 'contain' }}
              onError={() => {
                if (!isGift && extIndex + 1 < PHOTO_EXTS.length) setExtIndex(extIndex + 1)
                else setImgFailed(true)
              }}
            />
          ) : (
            <div style={{ background: '#A97B3F', color: '#142733', borderRadius: 8, padding: '60px 20px' }}>
              <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 32, margin: 0 }}>{product.name}</p>
            </div>
          )}
        </div>

        <div>
          <p style={{ letterSpacing: '0.25em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 12, fontWeight: 700, margin: 0 }}>
            {isGift ? (product.product_type === 'gift_set' ? 'Gift Set' : 'Glassware') : (product.island || 'Caribbean')}
          </p>
          <h1 style={{ fontSize: 40, margin: '10px 0', lineHeight: 1.1 }}>{product.name}</h1>

          {!isGift && (
            <p style={{ fontSize: 14, opacity: 0.7, textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>
              {product.brand || ''}{product.still ? ` • ${product.still}` : ''}{product.abv ? ` • ${product.abv}% ABV` : ''}
            </p>
          )}

          {!isGift && product.flavours && product.flavours.length > 0 && (
            <p style={{ fontSize: 15, lineHeight: 1.6 }}>
              <strong style={{ color: '#A97B3F' }}>Flavours:</strong> {product.flavours.join(', ')}
            </p>
          )}

          {!isGift && product.best_serve && (
            <p>
              <span style={{ background: '#F3EBDD', padding: '4px 10px', borderRadius: 20, fontWeight: 700, fontSize: 13 }}>
                Best for: {product.best_serve}
              </span>
            </p>
          )}

          {(product.seo_description || product.description) && (
            <p style={{ fontSize: 16, lineHeight: 1.7, opacity: 0.85 }}>
              {product.seo_description || product.description}
            </p>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(20,39,51,0.1)', paddingTop: 18, marginTop: 24 }}>
            <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 36, fontWeight: 600 }}>£{price.toFixed(2)}</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: inStock ? '#142733' : '#A97B3F' }}>
              {inStock ? 'In Stock' : 'Out of stock'}
            </span>
          </div>
          <p style={{ fontSize: 14, opacity: 0.7 }}>UK delivery £5.95 flat rate. 18+ only.</p>

          <button
            onClick={addToBasket}
            disabled={!inStock}
            style={{ marginTop: 12, width: '100%', background: justAdded ? '#A97B3F' : inStock ? '#142733' : '#ccc', color: '#F3EBDD', padding: '14px', borderRadius: 8, fontWeight: 700, fontSize: 16, cursor: inStock ? 'pointer' : 'not-allowed', border: 'none' }}
          >
            {justAdded ? 'Added ✓' : inStock ? 'Add to Basket' : 'Out of stock'}
          </button>
          {justAdded && (
            <p style={{ textAlign: 'center' }}>
              <a href="/basket" style={{ color: '#142733', fontWeight: 700 }}>View Basket →</a>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}