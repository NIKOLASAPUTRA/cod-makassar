import { useEffect,useState } from 'react'
import { Navigate,Link,useNavigate } from 'react-router-dom'
import { supabase,hasSupabase } from '../lib/supabase'
import { getProducts,getCategories,saveProduct,deleteProduct,saveCategory } from '../lib/api'
import { demoProducts,demoCategories } from '../lib/data'
import type {Product,Category} from '../lib/types'
import { LogOut,PackagePlus,Boxes,Tags,Settings,Trash2,Edit3,Plus,ExternalLink } from 'lucide-react'
const blank:Partial<Product>={name:'',brand:'',size:'',condition:'Sangat baik',price:0,description:'',status:'available',featured:false,slug:'',category_id:''}
export function AdminLogin(){
 const navigate=useNavigate()
 const [email,setEmail]=useState('')
 const [password,setPassword]=useState('')
 const [error,setError]=useState('')
 const [loading,setLoading]=useState(false)

 if(!hasSupabase)return <main className="admin-shell"><div className="admin-login"><div className="eyebrow">COD MAKASSAR · ADMIN</div><h1>Konfigurasi diperlukan</h1><p>Dashboard admin membutuhkan koneksi Supabase. Periksa konfigurasi .env.local.</p><Link className="btn btn-primary" to="/">Kembali ke website</Link></div></main>

 async function login(e:React.FormEvent){
  e.preventDefault()
  setLoading(true)
  setError('')
  try{
   const {data,error:loginError}=await supabase!.auth.signInWithPassword({
    email:email.trim(),
    password
   })
   if(loginError)throw loginError
   if(!data.user)throw new Error('Autentikasi tidak menghasilkan akun pengguna.')

   const {data:admin,error:adminError}=await supabase!
    .from('admin_users')
    .select('user_id')
    .eq('user_id',data.user.id)
    .maybeSingle()

   if(adminError)throw new Error('Gagal memeriksa hak akses admin: '+adminError.message)

   if(!admin){
    await supabase!.auth.signOut()
    throw new Error('Akun berhasil login, tetapi belum memiliki hak akses ADMIN.')
   }

   navigate('/admin',{replace:true})
  }catch(err:any){
   setError(err.message||'Login gagal. Silakan coba kembali.')
  }finally{
   setLoading(false)
  }
 }

 return <main className="admin-shell"><form className="admin-login" onSubmit={login}><div className="eyebrow">COD MAKASSAR · ADMIN</div><h1>Selamat datang kembali.</h1><p>Masuk untuk mengelola katalog toko.</p><label>Email admin<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></label>{error&&<p className="form-error">{error}</p>}<button className="btn btn-primary" disabled={loading}>{loading?'Memproses...':'Masuk ke dashboard'}</button><Link to="/" className="back-link">Kembali ke website</Link></form></main>
}
export default function Admin(){
 const [session,setSession]=useState<any>(null),[ready,setReady]=useState(false),[authorized,setAuthorized]=useState<boolean|null>(null),[products,setProducts]=useState<Product[]>([]),[categories,setCategories]=useState<Category[]>([]),[tab,setTab]=useState('products'),[editing,setEditing]=useState<Partial<Product>|null>(null),[newCategory,setNewCategory]=useState(''),[notice,setNotice]=useState(''),[busy,setBusy]=useState(false),[uploads,setUploads]=useState<File[]>([])
 useEffect(()=>{if(!supabase)return;let alive=true;supabase.auth.getSession().then(({data})=>{if(alive){setSession(data.session);setReady(true)}});const {data}=supabase.auth.onAuthStateChange((_e,s)=>{if(alive){setSession(s);setReady(true)}});return()=>{alive=false;data.subscription.unsubscribe()}},[])
 useEffect(()=>{let alive=true;async function verify(){if(!session){setAuthorized(false);return}setAuthorized(null);const {data,error}=await supabase!.from('admin_users').select('user_id').eq('user_id',session.user.id).maybeSingle();if(!alive)return;if(error){setNotice('Gagal memeriksa hak akses admin: '+error.message);setAuthorized(false);return}if(!data){setAuthorized(false);await supabase!.auth.signOut();return}setAuthorized(true)}if(ready)void verify();return()=>{alive=false}},[session,ready])
 async function refresh(){try{const [p,c]=await Promise.all([getProducts(),getCategories()]);setProducts(p);setCategories(c)}catch(e:any){setNotice(e.message)}}
 useEffect(()=>{if(session)refresh()},[session])
 if(!hasSupabase)return <AdminLogin/>
 if(!ready)return <div className="admin-shell">Memuat sesi admin...</div>
 if(!session)return <AdminLogin/>
  if(authorized===null)return <div className="admin-shell">Memeriksa akses admin...</div>
  if(!authorized)return <AdminLogin/>
 async function logout(){await supabase!.auth.signOut()}
 async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);try{await saveProduct({...editing,slug:editing?.slug||String(editing?.name).toLowerCase().replace(/[^a-z0-9]+/g,'-')},uploads);setNotice('Produk berhasil disimpan.');setEditing(null);setUploads([]);await refresh()}catch(e:any){setNotice(e.message)}setBusy(false)}
 async function remove(id:string){if(!confirm('Hapus produk ini?'))return;try{await deleteProduct(id);await refresh();setNotice('Produk dihapus.')}catch(e:any){setNotice(e.message)}}
 async function addCat(e:React.FormEvent){e.preventDefault();try{await saveCategory(newCategory);setNewCategory('');await refresh();setNotice('Kategori ditambahkan.')}catch(e:any){setNotice(e.message)}}
 return <main className="admin-layout"><aside className="admin-sidebar"><Link to="/" className="brand"><span className="brand-mark">CM</span><span>COD <b>MAKASSAR</b><small>ADMIN STUDIO</small></span></Link><div className="admin-nav"><button className={tab==='products'?'active':''} onClick={()=>{setTab('products');setEditing(null)}}><Boxes/> Produk</button><button className={tab==='categories'?'active':''} onClick={()=>setTab('categories')}><Tags/> Kategori</button><button className={tab==='settings'?'active':''} onClick={()=>setTab('settings')}><Settings/> Pengaturan</button></div><button className="logout-btn" onClick={logout}><LogOut/> Keluar</button></aside><section className="admin-main"><header className="admin-top"><div><small>ADMIN WORKSPACE</small><h1>{tab==='products'?'Manajemen Produk':tab==='categories'?'Manajemen Kategori':'Pengaturan Website'}</h1></div><a href="/" target="_blank" rel="noreferrer">Lihat website <ExternalLink size={15}/></a></header>{notice&&<div className="admin-notice">{notice}<button onClick={()=>setNotice('')}>Ã—</button></div>}
 {tab==='products'&&<>{editing?<form className="product-form" onSubmit={submit}><div className="form-head"><h2>{editing.id?'Edit produk':'Tambah produk'}</h2><button type="button" className="text-link" onClick={()=>setEditing(null)}>Tutup</button></div><div className="form-grid"><label>Nama produk<input required value={editing.name||''} onChange={e=>setEditing({...editing,name:e.target.value})}/></label><label>Merek<input required value={editing.brand||''} onChange={e=>setEditing({...editing,brand:e.target.value})}/></label><label>Kategori<select value={editing.category_id||''} onChange={e=>setEditing({...editing,category_id:e.target.value})}><option value="">Pilih kategori</option>{categories.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label>Ukuran<input required value={editing.size||''} onChange={e=>setEditing({...editing,size:e.target.value})}/></label><label>Kondisi<select value={editing.condition||'Sangat baik'} onChange={e=>setEditing({...editing,condition:e.target.value})}><option>Sangat baik</option><option>Baik</option><option>Cukup baik</option></select></label><label>Harga (Rupiah)<input type="number" min="0" required value={editing.price||''} onChange={e=>setEditing({...editing,price:Number(e.target.value)})}/></label><label>Status<select value={editing.status||'available'} onChange={e=>setEditing({...editing,status:e.target.value as any})}><option value="available">Tersedia</option><option value="sold">Terjual</option></select></label><label>URL Shopee produk<input value={editing.shopee_url||''} onChange={e=>setEditing({...editing,shopee_url:e.target.value})} placeholder="Opsional"/></label><label className="full-field">Deskripsi<textarea rows={4} value={editing.description||''} onChange={e=>setEditing({...editing,description:e.target.value})}/></label><label className="full-field">Foto produk (bisa pilih beberapa)<input type="file" accept="image/*" multiple onChange={e=>setUploads(Array.from(e.target.files||[]))}/><small>Gambar baru akan diunggah ke Supabase Storage. Foto lama tidak dihapus otomatis.</small></label><label className="check-field"><input type="checkbox" checked={Boolean(editing.featured)} onChange={e=>setEditing({...editing,featured:e.target.checked})}/> Produk unggulan</label></div><button className="btn btn-primary" disabled={busy}>{busy?'Menyimpan...':'Simpan produk'}</button></form>:<><div className="admin-stats"><div><small>Total produk</small><b>{products.length}</b></div><div><small>Tersedia</small><b>{products.filter(p=>p.status==='available').length}</b></div><div><small>Terjual</small><b>{products.filter(p=>p.status==='sold').length}</b></div><div><small>Kategori</small><b>{categories.length}</b></div></div><div className="admin-section-head"><h2>Daftar katalog</h2><button className="btn btn-primary" onClick={()=>setEditing({...blank})}><PackagePlus size={17}/> Tambah produk</button></div><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Produk</th><th>Merek</th><th>Harga</th><th>Status</th><th>Aksi</th></tr></thead><tbody>{products.map(p=><tr key={p.id}><td><b>{p.name}</b><small>{p.category}</small></td><td>{p.brand}</td><td>{new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(p.price)}</td><td><span className={`status ${p.status}`}>{p.status==='available'?'Tersedia':'Terjual'}</span></td><td><button className="table-action" onClick={()=>setEditing({...p,category_id:p.category_id||''})}><Edit3 size={16}/></button><button className="table-action danger" onClick={()=>remove(p.id)}><Trash2 size={16}/></button></td></tr>)}</tbody></table></div></>}</>}
 {tab==='categories'&&<><form className="category-add" onSubmit={addCat}><label>Nama kategori<input value={newCategory} onChange={e=>setNewCategory(e.target.value)} placeholder="Contoh: Outerwear" required/></label><button className="btn btn-primary"><Plus size={16}/> Tambah kategori</button></form><div className="category-admin-list">{categories.map(c=><div key={c.id}><Tags/><b>{c.name}</b><small>{c.slug}</small></div>)}</div></>}
 {tab==='settings'&&<div className="settings-info"><h2>Pengaturan toko</h2><p>Informasi kontak dan tautan utama saat ini dikelola melalui konfigurasi aplikasi.</p><p><b>WhatsApp:</b> 6282395297744</p><p><b>Shopee:</b> shopee.co.id/nikolasaputra2004</p><p>Pengelolaan headline, banner, dan footer melalui database belum diaktifkan pada versi awal ini.</p></div>}
 </section></main>
}
