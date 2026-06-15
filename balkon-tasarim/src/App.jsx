import { useState, useCallback } from 'react'
import Sahne from './components/Sahne'
import { FURNITURE_LIST } from './furniture'

let nextId = 1

export default function App() {
  const [esyalar, setEsyalar] = useState([])
  const [seciliId, setSeciliId] = useState(null)
  const [balkonW, setBalkonW] = useState(4)
  const [balkonD, setBalkonD] = useState(3)
  const [gorunum, setGorunum] = useState('3d')

  const seciliEsya = esyalar.find(e => e.id === seciliId)

  const esyaEkle = useCallback((tip) => {
    const furniture = FURNITURE_LIST.find(f => f.type === tip)
    if (!furniture) return
    const yeniEsya = {
      id: nextId++,
      type: furniture.type,
      label: furniture.label,
      color: furniture.color,
      size: [...furniture.size],
      position: [0, 0, 0],
      rotation: 0,
    }
    setEsyalar(prev => [...prev, yeniEsya])
    setSeciliId(yeniEsya.id)
  }, [])

  const esyaSil = useCallback(() => {
    if (!seciliId) return
    setEsyalar(prev => prev.filter(e => e.id !== seciliId))
    setSeciliId(null)
  }, [seciliId])

  const esyaGuncelle = useCallback((alan, deger) => {
    if (!seciliId) return
    setEsyalar(prev =>
      prev.map(e =>
        e.id === seciliId ? { ...e, [alan]: deger } : e
      )
    )
  }, [seciliId])

  const tasarimiSifirla = useCallback(() => {
    if (esyalar.length > 0 && !window.confirm('Tüm eşyaları silmek istediğinizden emin misiniz?')) return
    setEsyalar([])
    setSeciliId(null)
  }, [esyalar])

  return (
    <div className="app">
      {/* Sol panel */}
      <div className="sidebar">
        <div className="sidebar-header">🏠 Balkon Tasarım</div>

        {/* Balkon boyutu */}
        <div className="sidebar-section">
          <h3>Balkon Boyutu</h3>
          <div className="balkon-ayar">
            <div className="row-label">
              <span>Genişlik</span>
              <span>{balkonW}m</span>
            </div>
            <input
              type="range" min="2" max="8" step="0.5"
              value={balkonW}
              onChange={e => setBalkonW(Number(e.target.value))}
            />
            <div className="row-label" style={{ marginTop: 8 }}>
              <span>Derinlik</span>
              <span>{balkonD}m</span>
            </div>
            <input
              type="range" min="1.5" max="6" step="0.5"
              value={balkonD}
              onChange={e => setBalkonD(Number(e.target.value))}
            />
          </div>
        </div>

        {/* Eşya ekle */}
        <div className="sidebar-section">
          <h3>Eşya Ekle</h3>
          <div className="furniture-grid">
            {FURNITURE_LIST.map(f => (
              <button
                key={f.type}
                className="furniture-btn"
                onClick={() => esyaEkle(f.type)}
                title={f.label}
              >
                <span className="icon">{f.icon}</span>
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Seçili eşya */}
        {seciliEsya && (
          <div className="selected-panel">
            <h3>Seçili: {seciliEsya.label}</h3>

            <div className="control-row">
              <label>Döndür</label>
              <input
                type="range" min="0" max="360" step="15"
                value={Math.round((seciliEsya.rotation || 0) * 180 / Math.PI)}
                onChange={e => esyaGuncelle('rotation', Number(e.target.value) * Math.PI / 180)}
              />
              <span>{Math.round((seciliEsya.rotation || 0) * 180 / Math.PI)}°</span>
            </div>

            <div className="control-row">
              <label>Genişlik</label>
              <input
                type="range" min="0.3" max="3" step="0.1"
                value={seciliEsya.size[0]}
                onChange={e => esyaGuncelle('size', [Number(e.target.value), seciliEsya.size[1], seciliEsya.size[2]])}
              />
              <span>{seciliEsya.size[0]}m</span>
            </div>

            <div className="control-row">
              <label>Derinlik</label>
              <input
                type="range" min="0.3" max="3" step="0.1"
                value={seciliEsya.size[2]}
                onChange={e => esyaGuncelle('size', [seciliEsya.size[0], seciliEsya.size[1], Number(e.target.value)])}
              />
              <span>{seciliEsya.size[2]}m</span>
            </div>

            <button className="delete-btn" onClick={esyaSil}>
              🗑️ Eşyayı Sil
            </button>
          </div>
        )}

        {/* İstatistik */}
        <div className="sidebar-section">
          <h3>Özet</h3>
          <div style={{ fontSize: 12, color: '#888', lineHeight: 1.8 }}>
            <div>Alan: {balkonW} × {balkonD} = {(balkonW * balkonD).toFixed(1)} m²</div>
            <div>Eşya sayısı: {esyalar.length}</div>
          </div>
          {esyalar.length > 0 && (
            <button className="delete-btn" style={{ marginTop: 8 }} onClick={tasarimiSifirla}>
              🔄 Sıfırla
            </button>
          )}
        </div>
      </div>

      {/* 3D Sahne */}
      <div className="canvas-area">
        <div className="toolbar">
          <button
            className={gorunum === '3d' ? 'active' : ''}
            onClick={() => setGorunum('3d')}
          >
            🎲 3D Görünüm
          </button>
          <button
            className={gorunum === 'ust' ? 'active' : ''}
            onClick={() => setGorunum('ust')}
          >
            📐 Üstten Görünüm
          </button>
        </div>

        <Sahne
          esyalar={esyalar}
          setEsyalar={setEsyalar}
          seciliId={seciliId}
          setSeciliId={setSeciliId}
          balkonW={balkonW}
          balkonD={balkonD}
          gorunum={gorunum}
        />

        <div className="info-text">
          {seciliId
            ? '✋ Seçili eşyayı sürükle • Fare ile sahneyi döndür • Sol panel: boyut & döndürme'
            : '🖱️ Sol panelden eşya ekle • Eşyaya tıkla seç • Fare tekerleği: yakınlaştır'}
        </div>
      </div>
    </div>
  )
}
