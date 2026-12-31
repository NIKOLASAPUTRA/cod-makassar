export type Product = {
  id: string; name: string; slug: string; brand: string; category_id?: string | null
  category?: string; size: string; condition: string; price: number; description: string
  status: 'available' | 'sold'; featured: boolean; images: string[]; shopee_url?: string | null
  created_at?: string; is_demo?: boolean
}
export type Category = { id: string; name: string; slug: string; image_url?: string | null }