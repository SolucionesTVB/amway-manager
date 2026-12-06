import { useState, useEffect } from 'react'
import Sidebar   from './components/Sidebar.jsx'
import Toast     from './components/Toast.jsx'
import Dashboard from './components/Dashboard.jsx'
import Orders    from './components/Orders.jsx'
import NewOrder  from './components/NewOrder.jsx'
import Clients   from './components/Clients.jsx'
import Catalog   from './components/Catalog.jsx'
import Accounts  from './components/Accounts.jsx'

export default function App() {
  const [view,    setView]  = useState('dashboard')
  const [toast,   setToast] = useState(null)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 2800)
  }

  const [installed, setInstalled] = useState(() => window.matchMedia('(display-mode: standalone)').matches)
  useEffect(() => {
    const done = () => setInstalled(true)
    window.addEventListener('amway-installed', done)
    return () => window.removeEventListener('amway-installed', done)
  }, [])
  const installApp = async () => {
    const prompt = window.amwayInstallPrompt
    if (!prompt) {
      showToast('Abra el sistema en Chrome o Edge para instalarlo. Si ya está instalado, búsquelo en Aplicaciones.', 'error')
      return
    }
    try {
      await prompt.prompt()
      const choice = await prompt.userChoice
      if (choice.outcome === 'accepted') setInstalled(true)
    } catch { showToast('No se pudo iniciar la instalación. Recargue e intente nuevamente.', 'error') }
    finally { window.amwayInstallPrompt = null }
  }

  const pages = { Dashboard, Orders, NewOrder, Clients, Catalog }
  const Page  = {
    dashboard : Dashboard,
    orders    : Orders,
    new_order : NewOrder,
    clients   : Clients,
    catalog   : Catalog,
    accounts  : Accounts,
  }[view] || Dashboard

  return (
    <div style={{ display:'flex', height:'100vh', overflow:'hidden' }}>
      <Sidebar view={view} setView={setView} />

      <main style={{ flex:1, overflow:'auto', background:'#0d1710' }}>
        {!installed && <div style={{display:'flex',justifyContent:'flex-end',padding:'12px 28px 0'}}><button onClick={installApp} style={{background:'#166534',color:'#fff',border:'1px solid #4ade80',borderRadius:8,padding:'10px 16px',fontWeight:700,cursor:'pointer'}}>↓ Instalar aplicativo</button></div>}
        <Page setView={setView} showToast={showToast} />
      </main>

      {toast && <Toast msg={toast.msg} type={toast.type} />}
    </div>
  )
}
