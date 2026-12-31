import { supabase, hasSupabase } from './supabase'
import { demoProducts, demoCategories } from './data'
import type { Product, Category } from './types'

export async function getProducts(): Promise<Product[]> {
  if (!hasSupabase || !supabase) return demoProducts
  const { data, error } = await supabase.from('products').select('*, categories(name), product_images(url, is_primary, sort_order)').eq('is_published', true).order('created_at',{ascending:false})
  if (error) throw error
  return (data ?? []).map((p:any) => ({...p, category:p.categories?.name ?? '', images:(p.product_images ?? []).sort((a:any,b:any)=>Number(b.is_primary)-Number(a.is_primary)||a.sort_order-b.sort_order).map((i:any)=>i.url)}))
}
export async function getCategories(): Promise<Category[]> {
  if (!hasSupabase || !supabase) return demoCategories
  const {data,error}=await supabase.from('categories').select('*').order('name')
  if(error) throw error
  return data ?? []
}
export async function saveProduct(product: Partial<Product>, files: File[] = []) {
  if(!supabase) throw new Error('Supabase belum dikonfigurasi. Isi file .env.local terlebih dahulu.')
  const payload = {...product, category_id: product.category_id?.trim() || null, slug: product.slug || slugify(product.name || 'produk'), is_published:true}
  delete (payload as any).images; delete (payload as any).category
  const {data,error}=product.id ? await supabase.from('products').update(payload).eq('id',product.id).select().single() : await supabase.from('products').insert(payload).select().single()
  if(error) throw error
  if(files.length) {
    const uploaded:string[]=[]
    for(let i=0;i<files.length;i++){
      const path=`${data.id}/${Date.now()}-${files[i].name.replace(/[^a-zA-Z0-9.-]/g,'-')}`
      const up=await supabase.storage.from('product-images').upload(path,files[i],{upsert:false})
      if(up.error) throw up.error
      const pub=supabase.storage.from('product-images').getPublicUrl(path).data.publicUrl
      uploaded.push(pub)
    }
    const rows=uploaded.map((url,i)=>({product_id:data.id,url,is_primary:i===0,sort_order:i}))
    const ins=await supabase.from('product_images').insert(rows)
    if(ins.error) throw ins.error
  }
  return data
}
export async function deleteProduct(id:string) {
  if(!supabase) throw new Error('Supabase belum dikonfigurasi.')
  const {error}=await supabase.from('products').delete().eq('id',id)
  if(error) throw error
}
export async function saveCategory(name:string) {
  if(!supabase) throw new Error('Supabase belum dikonfigurasi.')
  const {error}=await supabase.from('categories').insert({name,slug:slugify(name)})
  if(error) throw error
}
export function slugify(s:string){return s.toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
