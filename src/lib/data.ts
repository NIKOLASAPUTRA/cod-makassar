import type { Product, Category } from './types'
export const demoCategories: Category[] = [
  {id:'c1',name:'Kaos',slug:'kaos'},{id:'c2',name:'Kemeja',slug:'kemeja'},{id:'c3',name:'Hoodie',slug:'hoodie'},
  {id:'c4',name:'Jaket',slug:'jaket'},{id:'c5',name:'Celana',slug:'celana'},{id:'c6',name:'Sweater',slug:'sweater'},
  {id:'c7',name:'Sepatu',slug:'sepatu'},{id:'c8',name:'Aksesori',slug:'aksesori'}
]
const photo = (id:string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`
export const demoProducts: Product[] = [
 {id:'d1',name:'Classic Logo Tee',slug:'classic-logo-tee',brand:'Polo Ralph Lauren',category:'Kaos',size:'M',condition:'Sangat baik',price:185000,description:'Kaos branded second pilihan dengan kondisi terawat. Detail bahan dan ukuran dapat dikonfirmasi melalui WhatsApp.',status:'available',featured:true,images:[photo('photo-1521572163474-6864f9cf17ab'),photo('photo-1521572163474-6864f9cf17ab')],is_demo:true},
 {id:'d2',name:'Oxford Casual Shirt',slug:'oxford-casual-shirt',brand:'Uniqlo',category:'Kemeja',size:'L',condition:'Baik',price:145000,description:'Kemeja kasual second, cocok untuk gaya smart casual. Produk contoh untuk pratinjau website.',status:'available',featured:true,images:[photo('photo-1598033129183-c4f50c736f10')],is_demo:true},
 {id:'d3',name:'Essential Hoodie',slug:'essential-hoodie',brand:'Champion',category:'Hoodie',size:'L',condition:'Sangat baik',price:225000,description:'Hoodie nyaman dengan tampilan minimalis. Silakan tanyakan detail kondisi kepada admin.',status:'available',featured:false,images:[photo('photo-1556821840-3a63f95609a7')],is_demo:true},
 {id:'d4',name:'Denim Trucker Jacket',slug:'denim-trucker-jacket',brand:'Levi’s',category:'Jaket',size:'M',condition:'Baik',price:275000,description:'Jaket denim second pilihan. Foto dan data ini merupakan produk demonstrasi.',status:'available',featured:true,images:[photo('photo-1543076447-215ad9ba6923')],is_demo:true},
 {id:'d5',name:'Straight Chino Pants',slug:'straight-chino-pants',brand:'Dockers',category:'Celana',size:'32',condition:'Sangat baik',price:165000,description:'Celana chino dengan kondisi terawat. Ukuran dapat dikonfirmasi kembali kepada admin.',status:'available',featured:false,images:[photo('photo-1473966968600-fa801b869a1a')],is_demo:true},
 {id:'d6',name:'Minimal Court Sneakers',slug:'minimal-court-sneakers',brand:'Adidas',category:'Sepatu',size:'42',condition:'Baik',price:320000,description:'Sepatu second pilihan. Silakan minta foto detail dan informasi kondisi melalui WhatsApp.',status:'available',featured:false,images:[photo('photo-1542291026-7eec264c27ff')],is_demo:true}
]