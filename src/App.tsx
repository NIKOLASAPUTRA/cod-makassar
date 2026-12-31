import { Routes,Route,useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Admin,{AdminLogin} from './pages/Admin'
function ScrollTop(){const {pathname}=useLocation();useEffect(()=>{window.scrollTo(0,0)},[pathname]);return null}
export default function App(){return <><ScrollTop/><Routes><Route path="/admin/login" element={<AdminLogin/>}/><Route path="/admin/*" element={<Admin/>}/><Route path="*" element={<><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/produk" element={<Products/>}/><Route path="/produk/:slug" element={<ProductDetail/>}/><Route path="/kategori/:slug" element={<Products/>}/><Route path="/tentang-kami" element={<Home/>}/></Routes><Footer/></>}/></Routes></>}