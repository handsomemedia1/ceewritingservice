import { createClient } from '@/utils/supabase/public';
import { withSiteServices } from '@/features/services/catalog';
import { getServicePrice, type ServicePrice } from '@/lib/servicePricing';

export type PricedServiceRow = {
  slug: string;
  name: string;
  desc_text: string | null;
  category: string;
  price: ServicePrice | null;
};

/** Every service with its live price, so buyer pages always show the same price as the service page. */
export async function getPricedServices(): Promise<PricedServiceRow[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('services')
    .select('slug, name, desc_text, price, max_price, currency, pricing_type, pricing_unit, categories(title)')
    .not('slug', 'is', null)
    .order('name');
  if (error || !data) return [];
  return withSiteServices(data).map((s: any) => ({
    slug: s.slug,
    name: String(s.name).trim(),
    desc_text: s.desc_text,
    category: s.categories?.title || 'Other services',
    price: getServicePrice(s),
  }));
}
