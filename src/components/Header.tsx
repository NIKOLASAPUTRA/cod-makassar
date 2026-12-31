import { Menu, X, ShoppingBag, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
const wa='https://wa.me/6282395297744'
export default function Header(){
 const [open,setOpen]=useState(false)
 return <header className="site-header"><div className="container nav-wrap"><Link to="/" className="brand"><span className="brand-mark">CM</span><span>COD <b>MAKASSAR</b><small>BRANDED SECOND, QUALITY FIRST.</small></span></Link>
 <button className="mobile-toggle icon-btn" onClick={()=>setOpen(!open)} aria-label="Buka menu">{open?<X/>:<Menu/>}</button>
 <nav className={open?'nav-links open':'nav-links'}><NavLink to="/" onClick={()=>setOpen(false)}>Beranda</NavLink><NavLink to="/produk" onClick={()=>setOpen(false)}>Semua Produk</NavLink><a href="/#kategori" onClick={()=>setOpen(false)}>Kategori</a><a href="/#tentang" onClick={()=>setOpen(false)}>Tentang Kami</a><a className="nav-shopee" href="https://shopee.co.id/nikolasaputra2004" target="_blank" rel="noreferrer"><ShoppingBag size={16}/> Shopee</a><a className="nav-wa" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp Admin</a></nav></div></header>
}