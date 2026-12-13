import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'Hadija Bakari Nassoro — Digital Product Builder',description:'Graphic design, brand identity and marketing creatives by Hadija Bakari Nassoro.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
