'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { parsePriceInput } from '@/lib/priceInput'

/** The site shows price and max_price; the Telegram bot shows the two text labels. Save both together. */
function priceFields(priceLabel: string, highPrice: string) {
  const price = parsePriceInput(priceLabel)
  const max_price = parsePriceInput(highPrice)
  if (!price) return { error: 'Type the base price as a number, for example 80,000' }
  if (max_price && max_price <= price) return { error: 'The high price must be more than the base price' }
  return { fields: { price, max_price, pricelabel: priceLabel, high_price: highPrice } }
}

export async function addCategory(title: string, description: string) {
  const supabase = await createClient()
  
  // Verify admin
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') return { error: 'Admin access required' }

  const { error } = await supabase.from('categories').insert([{ title, description }])
  if (error) return { error: error.message }
  
  revalidatePath('/dashboard/services')
  revalidatePath('/services')
  revalidatePath('/')
  return { success: true }
}

export async function editCategory(id: string, title: string, description: string, display_order: number) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') return { error: 'Admin access required' }

  const { error } = await supabase.from('categories').update({ title, description, display_order }).eq('id', id)
  if (error) return { error: error.message }
  
  revalidatePath('/dashboard/services')
  revalidatePath('/services')
  revalidatePath('/')
  return { success: true }
}

export async function addService(categoryId: string, name: string, desc: string, priceLabel: string, highPrice: string, popular: boolean, badge?: string, features?: string[]) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') return { error: 'Admin access required' }

  const prices = priceFields(priceLabel, highPrice)
  if (prices.error) return { error: prices.error }

  const { error } = await supabase.from('services').insert([{ 
    category_id: categoryId, name, desc_text: desc, ...prices.fields, popular, badge, features 
  }])
  
  if (error) return { error: error.message }
  
  revalidatePath('/dashboard/services')
  revalidatePath('/services')
  revalidatePath('/')
  return { success: true }
}

export async function deleteService(id: string) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') return { error: 'Admin access required' }

  const { error } = await supabase.from('services').delete().eq('id', id)
  if (error) return { error: error.message }
  
  revalidatePath('/dashboard/services')
  revalidatePath('/services')
  revalidatePath('/')
  return { success: true }
}

export async function deleteCategory(id: string) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') return { error: 'Admin access required' }

  const { error } = await supabase.from('categories').delete().eq('id', id)
  if (error) return { error: error.message }
  
  revalidatePath('/dashboard/services')
  revalidatePath('/services')
  revalidatePath('/')
  return { success: true }
}

export async function editService(id: string, name: string, desc: string, priceLabel: string, highPrice: string, popular: boolean, badge?: string, features?: string[]) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') return { error: 'Admin access required' }

  const prices = priceFields(priceLabel, highPrice)
  if (prices.error) return { error: prices.error }

  const { data: saved, error } = await supabase.from('services').update({ 
    name, desc_text: desc, ...prices.fields, popular, badge, features 
  }).eq('id', id).select('id')
  
  if (error) return { error: error.message }
  if (!saved?.length) return { error: 'Nothing was saved. Please sign in again and retry.' }
  
  // Prices appear on service, hire, help and price pages, so refresh every page.
  revalidatePath('/', 'layout')
  return { success: true }
}
