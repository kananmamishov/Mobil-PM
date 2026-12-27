import { useEffect, useState } from 'react'

export default function App() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch('/api/sirket')
      .then((r) => {
        if (!r.ok) throw new Error(r.status)
        return r.json()
      })
      .then((d) => {
        document.title = d.sehifenin_adi
        setData(d)
      })
      .catch(() => setError(true))
  }, [])

  // Çat ayrıca yüklənir: o açılmasa da, səhifə işləyir.
  useEffect(() => {
    if (!data) return
    fetch('/api/ayarlar')
      .then((r) => r.json())
      .then(async ({ chat_url }) => {
        if (!chat_url) return
        const { openChat } = await import('./chat.js')
        openChat(chat_url, data.sehifenin_adi)
      })
      .catch((e) => console.error('Çat yüklənmədi:', e))
  }, [data])

  if (error)
    return <p className="pm-message" role="alert">Məlumat yüklənmədi. Səhifəni yeniləyin.</p>
  if (!data) return <p className="pm-message">Yüklənir…</p>

  return (
    <>
      <header className="pm-header">
        <div className="pm-wrap">
          <h1 className="pm-title">{data.sehifenin_adi}</h1>
          <p className="pm-author">Yazan: {data.yazan}</p>
        </div>
      </header>

      <main className="pm-wrap pm-main">
        <section className="pm-panel" aria-labelledby="merheleler">
          <h2 className="pm-heading" id="merheleler">Mərhələlər</h2>
          <ol className="pm-stages">
            {data.merheleler.map((m) => (
              <li key={m.ad} className={m.bitib ? 'pm-card pm-stage pm-done' : 'pm-card pm-stage'}>
                <h3 className="pm-stage-name">{m.ad}</h3>
                <p className="pm-value">{m.veziyyet}</p>
                {m.mesul && <p className="pm-owner">Məsul: <strong className="pm-owner-name">{m.mesul}</strong></p>}
              </li>
            ))}
          </ol>
        </section>

        <div className="pm-pair">
          <section className="pm-card">
            <h2 className="pm-heading">Həftəlik görüş</h2>
            <p className="pm-time">{data.heftelik_gorus.saat}</p>
            <p className="pm-value">{data.heftelik_gorus.gun}</p>
          </section>
          <section className="pm-card">
            <h2 className="pm-heading">Yeni tələb</h2>
            <p className="pm-value pm-rule">{data.yeni_teleb}</p>
          </section>
        </div>
      </main>
    </>
  )
}
