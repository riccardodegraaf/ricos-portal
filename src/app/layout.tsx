import './globals.css'
import Link from 'next/link'

export const metadata = { title: "Rico’s Portaal", description: "Personeel" }

export default function RootLayout({ children }: { children: React.ReactNode }){
  return (
    <html lang="nl">
      <body>
        <div className="container">
          <header style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <h1>Rico’s Allround Diensten</h1>
            <nav className="nav">
              <Link href="/" className="btn">Dashboard</Link>
              <Link href="/news">Nieuws</Link>
              <Link href="/sops">SOP’s</Link>
              <Link href="/payslips">Loonstroken</Link>
              <Link href="/questions">Vragen</Link>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  )
}
