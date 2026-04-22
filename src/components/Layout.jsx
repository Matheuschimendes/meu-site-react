import Header from './Header'
import Footer from './Footer'
import Sidebar from './Sidebar'

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <div style={{ display: 'flex', gap: '20px', padding: '20px' }}>
        <Sidebar />
        <main>{children}</main>
      </div>
      <Footer />
    </>
  )
}