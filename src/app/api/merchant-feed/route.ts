import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!
);

const SITE = 'https://www.cane-compass.co.uk';

// Exact photo extension per rum sku, from public/rum
const RUM_PHOTO_EXT: Record<string, string> = {
  'BB-MG-BB-700': 'png',
  'BB-MG-ECL-700': 'png',
  'CB-PL-3S-700': 'avif',
  'GY-ED-08-700': 'png',
  'GY-ED-12-700': 'png',
  'JM-APP-08-700': 'webp',
  'JM-APP-12-700': 'webp',
  'JM-APP-SIG-700': 'webp',
  'JM-HAM-08-700': 'webp',
  'JM-WN-WOP-700': 'webp',
  'JM-WP-109-700': 'avif',
  'JM-WP-SEL-700': 'avif',
  'LC-CR-SPC-700': 'webp',
  'TT-ANG-1919-700': 'webp',
};

function esc(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const { data: rums } = await supabase
    .from('rums')
    .select('*')
    .eq('is_active', true)
    .order('name');

  const { data: gifts } = await supabase
    .from('shop_products')
    .select('*')
    .eq('is_active', true)
    .order('id');

  const items: string[] = [];

  for (const r of rums || []) {
    const ext = RUM_PHOTO_EXT[r.sku] || 'webp';
    const price = Number(r.price) || 0;
    if (!r.slug || price <= 0) continue;
    items.push(`    <item>
      <g:id>${esc(r.sku)}</g:id>
      <g:title>${esc(r.name)} Rum 70cl</g:title>
      <g:description>${esc(r.seo_description || r.description || r.name)}</g:description>
      <g:link>${SITE}/shop/${esc(r.slug)}</g:link>
      <g:image_link>${SITE}/rum/${esc(r.sku)}.${ext}</g:image_link>
      <g:availability>${(r.stock_quantity || 0) > 0 ? 'in_stock' : 'out_of_stock'}</g:availability>
      <g:price>${price.toFixed(2)} GBP</g:price>
      <g:brand>${esc(r.brand || 'Cane Compass')}</g:brand>
      <g:condition>new</g:condition>
      <g:identifier_exists>no</g:identifier_exists>
      <g:product_type>Alcoholic Beverages &gt; Rum</g:product_type>
      <g:shipping>
        <g:country>GB</g:country>
        <g:price>5.95 GBP</g:price>
      </g:shipping>
    </item>`);
  }

  for (const g of gifts || []) {
    const price = g.price_pence ? Number(g.price_pence) / 100 : 0;
    if (!g.slug || !g.image_url || price <= 0) continue;
    items.push(`    <item>
      <g:id>${esc(g.slug)}</g:id>
      <g:title>${esc(g.name)}</g:title>
      <g:description>${esc(g.seo_description || g.description || g.name)}</g:description>
      <g:link>${SITE}/shop/${esc(g.slug)}</g:link>
      <g:image_link>${SITE}${esc(g.image_url)}</g:image_link>
      <g:availability>${(g.stock_quantity || 0) > 0 ? 'in_stock' : 'out_of_stock'}</g:availability>
      <g:price>${price.toFixed(2)} GBP</g:price>
      <g:brand>Final Touch</g:brand>
      <g:condition>new</g:condition>
      <g:identifier_exists>no</g:identifier_exists>
      <g:product_type>${g.product_type === 'gift_set' ? 'Gift Sets' : 'Glassware'}</g:product_type>
      <g:shipping>
        <g:country>GB</g:country>
        <g:price>5.95 GBP</g:price>
      </g:shipping>
    </item>`);
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>Cane Compass</title>
    <link>${SITE}</link>
    <description>Curated rum shop - UK</description>
${items.join('\n')}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}