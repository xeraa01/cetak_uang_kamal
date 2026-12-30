import Ledger from '../components/ledger.component.jsx'

export default function Page() {
  return <div data-node-id="kategori-root" style={{ minHeight: '100dvh', background: 'var(--color-canvas)', color: 'var(--color-text)' }}>
    <Ledger start="kategori" />
  </div>
}
