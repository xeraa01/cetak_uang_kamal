import { useState, useRef, useEffect } from 'react'

export const fonts = ['https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap']

const calendar = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Jakarta' })
const today = calendar.format(new Date())
const currentMonth = today.slice(0, 7)
const days = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']
const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
const expense = ['Makan', 'Transport', 'Belanja', 'Tagihan', 'Hiburan', 'Lainnya']
const income = ['Gaji', 'Freelance', 'Bonus', 'Lainnya']
const categories = {
  Makan: ['utensils', 'yellow'], Transport: ['bike', 'blue'], Belanja: ['shopping-bag', 'pink'],
  Tagihan: ['receipt-text', 'violet'], Hiburan: ['clapperboard', 'pink'], Lainnya: ['ellipsis', 'border'],
  Gaji: ['wallet', 'mint'], Freelance: ['briefcase-business', 'mint'], Bonus: ['gift', 'lime']
}

function shift(date, delta) {
  const value = new Date(date + 'T12:00:00+07:00')
  return calendar.format(new Date(value.getTime() + delta * 86400000))
}

function monthEnd(month) {
  const start = month + '-01'
  return month === currentMonth ? today : shift(shift(start, 31).slice(0, 7) + '-01', -1)
}

function monthName(month) {
  return months[Number(month.slice(5)) - 1] + ' ' + month.slice(0, 4)
}

function dayName(date) {
  if (date === today) return 'Hari ini'
  if (date === shift(today, -1)) return 'Kemarin'
  return Number(date.slice(8)) + ' ' + monthName(date.slice(0, 7))
}

const number = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 })
function money(value, hidden) {
  if (hidden) return '••••••'
  return (value < 0 ? '−' : '') + 'Rp' + number.format(Math.abs(value))
}

function total(rows, kind) {
  return rows.reduce((sum, row) => row.kind === kind ? sum + row.amount : sum, 0)
}

function sample(id, offset, time, note, category, amount) {
  return { id, date: shift(today, -offset), time, note, category, amount, kind: income.includes(category) ? 'in' : 'out' }
}

const previous = shift(currentMonth + '-01', -1)
const initial = [
  sample('lunch', 0, '12.30', 'Makan siang', 'Makan', 35000),
  sample('ride', 0, '09.15', 'Ojek ke kantor', 'Transport', 18000),
  sample('design', 0, '08.40', 'Proyek desain', 'Freelance', 750000),
  sample('coffee', 0, '07.20', 'Kopi susu', 'Makan', 22000),
  sample('market', 1, '17.15', 'Belanja sayur', 'Belanja', 110000),
  sample('breakfast', 2, '10.30', 'Bubur ayam', 'Makan', 55000),
  sample('cinema', 3, '20.45', 'Nonton bareng', 'Hiburan', 158000),
  sample('dinner', 4, '18.40', 'Bakmi dan es teh', 'Makan', 97000),
  sample('petrol', 5, '07.25', 'Bensin', 'Transport', 83000),
  sample('fruit', 6, '10.30', 'Buah dan susu', 'Belanja', 135000),
  { ...sample('rent', 0, '07.00', 'Sewa kos', 'Tagihan', 2200000), date: currentMonth + '-01' },
  { ...sample('power', 0, '06.30', 'Listrik dan air', 'Tagihan', 312000), date: currentMonth + '-01' },
  { ...sample('salary', 0, '06.00', 'Gaji bulanan', 'Gaji', 7750000), date: currentMonth + '-01' },
  { ...sample('last-rent', 0, '09.00', 'Sewa kos', 'Tagihan', 2200000), date: previous },
  { ...sample('last-income', 0, '08.00', 'Gaji bulanan', 'Gaji', 7750000), date: previous.slice(0, 7) + '-01' }
]

function Icon({ name, size = 20 }) {
  return <iconify-icon icon={'lucide:' + name} width={size} height={size} aria-hidden="true" style={{ display: 'inline-flex', flexShrink: 0, width: size, height: size }}></iconify-icon>
}

function Heading({ children }) {
  return <h2 style={{ margin: 0, fontSize: 'var(--text-body-lg)', fontWeight: 'var(--weight-bold)', letterSpacing: 'var(--tracking-display)', lineHeight: 'var(--leading-tight)' }}>{children}</h2>
}

function Tag({ name, small, custom }) {
  const [icon, color] = custom || categories[name]
  return <span style={{ display: 'grid', placeItems: 'center', flexShrink: 0, borderRadius: 'var(--radius-pill)', width: small ? 34 : 46, height: small ? 34 : 46, background: 'color-mix(in srgb, var(--color-' + color + ') ' + (color === 'violet' ? '22%' : color === 'mint' ? '80%' : '48%') + ', var(--color-canvas))' }}>
    <Icon name={icon} size={small ? 18 : 22} />
  </span>
}

function Header({ month, choose }) {
  return <header data-node-id="ledger-header" className="ledger-between" style={{ minHeight: 72, gap: 'var(--space-8)' }}>
    <h1 className="ledger-brand" style={{ display: 'flex', alignItems: 'center', margin: 0, gap: 'var(--space-8)', letterSpacing: 'var(--tracking-display)', fontWeight: 'var(--weight-bold)' }}>
      <span aria-hidden="true" style={{ width: 34, height: 32, display: 'block', position: 'relative' }}>
        <span style={{ position: 'absolute', inset: '10% 12% 24% 5%', borderRadius: 'var(--space-6)', background: 'var(--color-primary-active)', transform: 'rotate(-14deg)' }} />
        <span style={{ position: 'absolute', inset: '9% 18% 30% 12%', borderRadius: 'var(--space-4)', background: 'var(--color-lime)', transform: 'rotate(-10deg)' }} />
        <span style={{ position: 'absolute', inset: '24% 0 0', borderRadius: 'var(--space-6)', background: 'var(--color-primary)' }} />
        <span style={{ position: 'absolute', inset: '47% -4% 23% 64%', borderRadius: 'var(--radius-pill) 0 0 var(--radius-pill)', background: 'var(--color-lime)' }} />
        <span style={{ position: 'absolute', top: '56%', left: '72%', borderRadius: 'var(--radius-pill)', background: 'var(--color-primary-active)', width: 4, height: 4 }} />
      </span>
      Catat Duit
    </h1>
    <MonthButton month={month} choose={choose} />
  </header>
}

function MoneyArt() {
  return <div aria-hidden="true" className="ledger-art" style={{ position: 'absolute', pointerEvents: 'none', zIndex: -1, width: 124, height: 106, top: 'var(--space-8)', right: 'var(--space-8)' }}>
    <span style={{ position: 'absolute', inset: '-20% -6% -98% -40%', overflow: 'clip' }}>
      <span className="ledger-rings" style={{ position: 'absolute', width: 202, height: 202, top: '-28%', right: '-45%', borderRadius: 'var(--radius-pill)' }} />
    </span>
    <span className="ledger-bill" style={{ position: 'absolute', width: 80, height: 48, top: '22%', right: '12%', transform: 'rotate(26deg)', background: 'var(--color-focus-ring)', borderRadius: 'var(--space-6)' }} />
    <span className="ledger-bill" style={{ position: 'absolute', width: 80, height: 48, top: '33%', right: '15%', transform: 'rotate(13deg)', background: 'var(--color-lime)', borderRadius: 'var(--space-6)' }}>
      <span style={{ position: 'absolute', inset: 'var(--space-4)', borderRadius: 'var(--space-4)', border: '1px solid var(--color-primary)' }} />
      <span style={{ position: 'absolute', inset: '21% 35%', borderRadius: 'var(--radius-pill)', background: 'var(--color-primary)' }} />
      <span style={{ position: 'absolute', width: 7, height: 7, top: '43%', right: '15%', background: 'var(--color-primary)', borderRadius: 'var(--radius-pill)' }} />
    </span>
    <span style={{ position: 'absolute', width: 49, height: 49, top: '43%', left: '9%', display: 'grid', placeItems: 'center', border: '2px solid var(--color-text)', borderRadius: 'var(--radius-pill)', background: 'var(--color-yellow)', transform: 'rotate(-15deg)', boxShadow: 'var(--space-4) var(--space-2) 0 var(--color-warning), var(--space-4) var(--space-2) 0 var(--space-2) var(--color-text)' }}>
      <span style={{ display: 'grid', placeItems: 'center', width: 36, height: 36, color: 'var(--color-text)', fontWeight: 'var(--weight-bold)', border: '1px solid var(--color-warning)', letterSpacing: 'var(--tracking-display)', borderRadius: 'var(--radius-pill)', fontSize: 'var(--text-body-lg)' }}>Rp</span>
    </span>
    <span className="ledger-shine" style={{ width: 18, top: '11%', left: '12%', background: 'var(--color-lime)' }} />
    <span className="ledger-shine" style={{ width: 12, top: '82%', right: '18%', background: 'var(--color-yellow)' }} />
    <span className="ledger-shine" style={{ width: 8, top: '8%', left: '31%', background: 'var(--color-canvas)' }} />
  </div>
}

function Metric({ incoming, amount, hidden }) {
  return <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)', minWidth: 0 }}>
    <span className="ledger-direction" style={{ alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: 32, height: 32, borderRadius: 'var(--radius-pill)', color: incoming ? 'var(--color-lime)' : 'var(--color-yellow)', background: 'color-mix(in srgb, var(--color-canvas) 13%, transparent)' }}>
      <Icon name={incoming ? 'arrow-down-left' : 'arrow-up-right'} size={19} />
    </span>
    <span style={{ minWidth: 0 }}>
      <span style={{ display: 'block', fontSize: 'var(--text-label-sm)', color: 'var(--color-on-primary)', marginBottom: 'var(--space-2)' }}>{incoming ? 'Pemasukan' : 'Pengeluaran'}</span>
      <strong className="ledger-metric" data-long={!hidden && amount > 99999999} data-wide={!hidden && amount > 9999999999} style={{ display: 'block', overflowWrap: 'anywhere', fontWeight: 'var(--weight-semibold)', letterSpacing: 'var(--tracking-heading)' }}>{money(amount, hidden)}</strong>
    </span>
  </div>
}

function Balance({ earned, spent, hidden, toggle, add }) {
  const balance = earned - spent
  const large = !hidden && (balance > 9999999 || balance < -999999)
  return <section className="ledger-balance" data-node-id="ledger-saldo" aria-label="Saldo bulan ini" style={{ position: 'relative', isolation: 'isolate', overflow: 'clip', borderRadius: 'var(--radius-panel)', background: 'var(--color-primary)', color: 'var(--color-canvas)' }}>
    {!large && <MoneyArt />}
    <button type="button" className="ledger-peek" data-action="tampilkan-nominal" onClick={toggle} aria-label={hidden ? 'Tampilkan nominal' : 'Sembunyikan nominal'} aria-pressed={hidden} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)', minHeight: 44, marginTop: 'calc(-1 * var(--space-12))', color: 'var(--color-on-primary)', fontWeight: 'var(--weight-medium)' }}>
      Sisa uang <Icon name={hidden ? 'eye-off' : 'eye'} size={17} />
    </button>
    <div className="ledger-amount" data-long={large} data-wide={!hidden && Math.abs(balance) > 99999999999} style={{ fontWeight: 'var(--weight-semibold)', lineHeight: 'calc(var(--leading-solid) + .2)', letterSpacing: 'var(--tracking-display)', overflowWrap: 'anywhere' }}>{money(balance, hidden)}</div>
    <div data-node-id="ledger-arus-kas" className="ledger-totals" style={{ display: 'grid', position: 'relative', marginTop: 'calc(var(--space-16) + var(--space-4))', paddingTop: 'var(--space-16)', borderTop: '1px solid color-mix(in srgb, var(--color-canvas) 22%, transparent)' }}>
      <Metric incoming amount={earned} hidden={hidden} />
      <Metric amount={spent} hidden={hidden} />
    </div>
    <button type="button" className="ledger-main-action" onClick={add} data-action="catat-pengeluaran" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-8)', marginTop: 'var(--space-16)', width: '100%', minHeight: 48, borderRadius: 'var(--radius-control)', color: 'var(--color-text)', fontSize: 'var(--text-body-md)', fontWeight: 'var(--weight-semibold)' }}>
      <Icon name="plus" size={21} /> Catat Pengeluaran
    </button>
  </section>
}

function Trend({ records, date, select, hidden }) {
  const last = monthEnd(date.slice(0, 7))
  let end = last
  while (date < shift(end, -6)) end = shift(end, -7)
  const week = Array.from({ length: 7 }, (_, i) => shift(end, i - 6)).map(day => ({
    day, amount: total(records.filter(item => item.date === day), 'out')
  }))
  const high = Math.max(1, ...week.map(item => item.amount))
  const daily = week.find(item => item.day === date)?.amount || 0
  return <section className="ledger-trend" data-node-id="ledger-pengeluaran-harian" aria-label="Pengeluaran tujuh hari" style={{ display: 'grid', alignItems: 'center', paddingBlock: 'calc(var(--space-16) + var(--space-4))', gap: 'var(--space-12)', borderBottom: '1px solid var(--color-border-subtle)' }}>
    <div aria-live="polite">
      <div style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-text-muted)', marginBottom: 'var(--space-6)' }}>Pengeluaran {date === today ? 'hari ini' : date === shift(today, -1) ? 'kemarin' : Number(date.slice(8)) + ' ' + months[Number(date.slice(5, 7)) - 1].slice(0, 3)}</div>
      <strong className="ledger-daily" data-long={!hidden && daily > 9999999} data-wide={!hidden && daily > 999999999} style={{ letterSpacing: 'var(--tracking-display)', fontWeight: 'var(--weight-bold)', overflowWrap: 'anywhere' }}>{money(daily, hidden)}</strong>
    </div>
    <div data-node-id="ledger-diagram" style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0,1fr))' }}>
      {week.map(item => <button type="button" data-action="pilih-hari" key={item.day} aria-pressed={date === item.day} aria-label={dayName(item.day) + ', ' + money(item.amount, hidden)} className="ledger-bar" onClick={() => select(item.day)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'end', gap: 'var(--space-6)', height: 76, fontSize: 'var(--text-label-sm)' }}>
        <span style={{ width: '60%', maxWidth: 24, minHeight: 4, height: Math.round(52 * item.amount / high), borderRadius: 'var(--space-6)' }} />
        {days[new Date(item.day + 'T12:00:00').getDay()]}
      </button>)}
    </div>
  </section>
}

function Rows({ rows, detail, hidden }) {
  if (!rows.length) return <div style={{ textAlign: 'center', padding: 'var(--space-32) var(--space-12)', color: 'var(--color-text-muted)' }}><Icon name="inbox" size={26} /><p style={{ margin: 'var(--space-8) 0 0' }}>Belum ada transaksi.</p></div>
  return <div>{rows.map(item => <button key={item.id} type="button" className="ledger-row" data-action="detail-transaksi" onClick={() => detail(item)} style={{ display: 'flex', width: '100%', minHeight: 70, textAlign: 'left', alignItems: 'center', paddingBlock: 'var(--space-8)', gap: 'var(--space-12)' }}>
    <Tag name={item.category} custom={item.badge} />
    <span style={{ flex: 1, minWidth: 0 }}>
      <span className="ledger-row-title" style={{ display: 'block', fontWeight: 'var(--weight-semibold)', letterSpacing: 'var(--tracking-heading)', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{item.note || item.category}</span>
      <span style={{ display: 'block', fontSize: 'var(--text-label-sm)', marginTop: 'var(--space-4)', color: 'var(--color-text-muted)' }}>{item.note && item.category + ' · '}{item.time}</span>
    </span>
    <strong className="ledger-row-title ledger-price" data-wide={!hidden && item.amount > 99999999} style={{ overflowWrap: 'anywhere', textAlign: 'right', fontWeight: 'var(--weight-semibold)', letterSpacing: 'var(--tracking-heading)', color: item.kind === 'in' ? 'var(--color-positive)' : 'var(--color-text)' }}>
      {item.kind === 'in' ? '+' : '−'}{money(item.amount, hidden)}
    </strong>
  </button>)}</div>
}

function NavTab({ name, icon, active, go }) {
  return <button type="button" className="ledger-nav-tab" aria-current={active === name.toLowerCase() ? 'page' : undefined} data-action={'tab-' + name.toLowerCase()} onClick={() => go(name.toLowerCase())} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-4)', justifyContent: 'center', fontSize: 'var(--text-label-sm)', minHeight: 66 }}>
    <span style={{ display: 'grid', placeItems: 'center', width: 52, height: 32, borderRadius: 'var(--radius-pill)' }}><Icon name={icon} size={22} /></span>
    {name}
  </button>
}

function Sheet({ title, close, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const modal = ref.current
    modal.showModal()
    return () => modal.close()
  }, [])
  return <dialog ref={ref} aria-labelledby="sheet-title" onCancel={close} onClick={e => { if (e.target === ref.current) close() }} className="ledger-sheet" style={{ background: 'var(--color-canvas)', color: 'var(--color-text)', width: 'min(100%, 500px)', maxWidth: '100%', padding: 0, maxHeight: '94dvh', overscrollBehavior: 'contain' }}>
    <div className="ledger-gutter" style={{ paddingBottom: 'calc(var(--space-24) + env(safe-area-inset-bottom))' }}>
      <div className="ledger-between" style={{ paddingBlock: 'var(--space-12)' }}>
        <h2 id="sheet-title" style={{ fontSize: 'var(--text-body-lg)', letterSpacing: 'var(--tracking-display)', margin: 0 }}>{title}</h2>
        <button type="button" className="ledger-round" data-action="tutup" aria-label="Tutup" onClick={close}><Icon name="x" /></button>
      </div>
      {children}
    </div>
  </dialog>
}

function MonthPicker({ month, select }) {
  const [year, setYear] = useState(Number(month.slice(0, 4)))
  return <div data-node-id="ledger-pilih-bulan">
    <div className="ledger-between" style={{ marginBottom: 'var(--space-16)' }}>
      <button type="button" className="ledger-round" aria-label="Tahun sebelumnya" data-action="mundur" disabled={year <= 1900} onClick={() => setYear(year - 1)}><Icon name="chevron-left" /></button>
      <Heading>{year}</Heading>
      <button type="button" className="ledger-round" aria-label="Tahun berikutnya" data-action="maju" disabled={year >= Number(currentMonth.slice(0, 4))} onClick={() => setYear(year + 1)}><Icon name="chevron-right" /></button>
    </div>
    <div className="ledger-thirds">{months.map((name, i) => {
      const value = year + '-' + String(i + 1).padStart(2, '0')
      return <button key={value} type="button" className="ledger-choice" data-action="ganti-bulan" disabled={value > currentMonth} aria-pressed={value === month} onClick={() => select(value)}>{name}</button>
    })}</div>
    <button type="button" className="ledger-solid" data-action="bulan-ini" onClick={() => select(currentMonth)} style={{ width: '100%', marginTop: 'var(--space-16)' }}>Bulan ini</button>
  </div>
}

function price(value) {
  return Number(value.replace(/\D/g, '').slice(0, 12))
}

function Editor({ item, day, save, custom }) {
  const [kind, setKind] = useState(item?.kind || 'out')
  const [amount, setAmount] = useState(item?.amount || 0)
  const [category, setCategory] = useState(item?.category || '')
  const [date, setDate] = useState(item?.date || day)
  const [note, setNote] = useState(item?.note || '')
  const choices = categoryNames(kind, custom)
  const quick = kind === 'out' ? [10000, 25000, 50000, 100000] : [50000, 100000, 500000, 1000000]
  function changeKind(next) {
    if (kind !== next) {
      setKind(next)
      setCategory('')
    }
  }
  function submit(event) {
    event.preventDefault()
    if (!amount || !category || !date || date > today) return
    save({ ...item, kind, category, amount, date, note: note.trim() })
  }
  return <form data-node-id="ledger-form" className="ledger-stack" onSubmit={submit}>
    <div data-node-id="ledger-jenis" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', background: 'var(--color-surface-muted)', borderRadius: 'var(--radius-control)', padding: 'var(--space-4)' }}>
      <button type="button" className="ledger-segment" aria-pressed={kind === 'out'} data-action="pengeluaran" onClick={() => changeKind('out')}><Icon name="arrow-up-right" size={18} />Pengeluaran</button>
      <button type="button" className="ledger-segment" aria-pressed={kind === 'in'} data-action="pemasukan" onClick={() => changeKind('in')}><Icon name="arrow-down-left" size={18} />Pemasukan</button>
    </div>
    <div data-node-id="ledger-nominal">
      <label className="ledger-field">Nominal
        <span className="ledger-numeric" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-6)', fontSize: 'var(--text-heading-sm)', fontWeight: 'var(--weight-semibold)', paddingBottom: 'var(--space-8)' }}>Rp
          <input required inputMode="numeric" type="text" maxLength={15} aria-label="Nominal rupiah" placeholder="0" value={amount ? number.format(amount) : ''} onChange={e => setAmount(price(e.target.value))} style={{ border: 0, padding: 0, minWidth: 0, width: '100%', font: 'inherit', color: 'inherit', background: 'transparent', outline: 'none' }} />
        </span>
      </label>
      <div className="ledger-quick" style={{ display: 'grid', gap: 'var(--space-6)', marginTop: 'var(--space-12)' }}>
        {quick.map(value => <button type="button" className="ledger-choice" key={value} data-action="nominal-cepat" aria-pressed={amount === value} onClick={() => setAmount(value)} style={{ fontSize: 'var(--text-label-sm)' }}>{money(value)}</button>)}
      </div>
    </div>
    <div data-node-id="ledger-kategori" className="ledger-field">
      <span>Kategori</span>
      <div className="ledger-thirds">
        {choices.map(name => <button type="button" className="ledger-choice ledger-category" key={name} data-action="pilih-kategori" aria-pressed={category === name} onClick={() => setCategory(name)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBlock: 'var(--space-8)', gap: 'var(--space-4)', fontSize: 'var(--text-label-sm)' }}>
          <Tag name={name} custom={custom.find(entry => entry.name === name)?.badge} small />{name}
        </button>)}
      </div>
    </div>
    <label className="ledger-field">Catatan (opsional)
      <input className="ledger-input" value={note} onChange={e => setNote(e.target.value)} maxLength={100} placeholder={kind === 'out' ? 'Misalnya, makan siang' : 'Misalnya, gaji bulanan'} />
    </label>
    <label className="ledger-field">Tanggal
      <input type="date" className="ledger-input" value={date} required min="1900-01-01" max={today} onChange={e => setDate(e.target.value)} />
    </label>
    <button type="submit" className="ledger-solid" data-action="simpan" disabled={!amount || !category || !date || date > today}>Simpan</button>
  </form>
}


function MonthButton({ month, choose }) {
  return <button type="button" className="ledger-period" data-action="pilih-bulan" aria-haspopup="dialog" onClick={choose} style={{ display: 'flex', alignItems: 'center', minHeight: 44, gap: 'var(--space-8)', borderRadius: 'var(--radius-pill)', fontWeight: 'var(--weight-medium)' }}>
      <span className="ledger-calendar-mark"><Icon name="calendar-days" size={16} /></span>{monthName(month)}<Icon name="chevron-down" size={16} />
    </button>
}
function BarTitle({ title, back, action }) {
  return <header className="ledger-line" style={{ minHeight: 80, gap: 'var(--space-12)' }}>
    {back && <button className="ledger-round" type="button" data-action="kembali" aria-label="Kembali" onClick={back}><Icon name="arrow-left" /></button>}
    <h1 className={back ? 'ledger-subhead' : 'ledger-title'} style={{ flex: 1, letterSpacing: 'var(--tracking-display)', margin: 0, lineHeight: 'var(--leading-tight)' }}>{title}</h1>
    {action}
  </header>
}

function Toggle({ value, set, all }) {
  return <div className="ledger-switcher">
    {all && <button type="button" className="ledger-segment" aria-pressed={!value} data-action="semua" onClick={() => set('')}>Semua</button>}
    <button type="button" className="ledger-segment" aria-pressed={value === 'out'} data-action="pengeluaran" onClick={() => set('out')}>Pengeluaran</button>
    <button type="button" className="ledger-segment" aria-pressed={value === 'in'} data-action="pemasukan" onClick={() => set('in')}>Pemasukan</button>
  </div>
}

function Period({ range, change }) {
  return <div className="ledger-pair">
    <label className="ledger-field">Dari tanggal
      <input className="ledger-input" type="date" min="1900-01-01" max={range.end || today} value={range.start} onChange={e => change({ ...range, start: e.target.value })} required />
    </label>
    <label className="ledger-field">Sampai tanggal
      <input className="ledger-input" type="date" min={range.start || '1900-01-01'} max={today} value={range.end} onChange={e => change({ ...range, end: e.target.value })} required />
    </label>
  </div>
}

function rangeFor(month) {
  return { start: month + '-01', end: monthEnd(month), category: '' }
}

function Filters({ value, apply, names, month, close }) {
  const [draft, setDraft] = useState(value)
  return <Sheet title="Filter transaksi" close={close}>
    <form className="ledger-stack" onSubmit={event => { event.preventDefault(); apply(draft) }}>
      <Period range={draft} change={setDraft} />
      <label className="ledger-field">Kategori
        <select className="ledger-input" value={draft.category} onChange={e => setDraft({ ...draft, category: e.target.value })}>
          <option value="">Semua kategori</option>
          {names.map(name => <option key={name}>{name}</option>)}
        </select>
      </label>
      <div className="ledger-pair">
        <button type="button" className="ledger-choice" data-action="reset-filter" onClick={() => apply(rangeFor(month))}>Atur ulang</button>
        <button type="submit" className="ledger-solid" data-action="terapkan">Terapkan</button>
      </div>
    </form>
  </Sheet>
}

function inRange(row, range) {
  return row.date >= range.start && row.date <= range.end
}

function shortest(date) {
  return Number(date.slice(8)) + ' ' + months[Number(date.slice(5, 7)) - 1].slice(0, 3)
}

function History({ records, detail, hidden, month, custom, filter, setFilter, add }) {
  const [open, setOpen] = useState(false)
  const range = filter.range || rangeFor(month)
  const visible = records.filter(item => inRange(item, range) &&
    (!filter.kind || item.kind === filter.kind) && (!range.category || item.category === range.category) &&
    (item.note + ' ' + item.category + ' ' + item.amount).toLowerCase().includes(filter.search.trim().toLowerCase()))
  const dates = [...new Set(visible.map(item => item.date))]
  const useRange = range.start !== month + '-01' || range.end !== monthEnd(month)
  const active = !!range.category || useRange
  function update(changes) { setFilter({ ...filter, ...changes }) }
  return <section data-node-id="ledger-riwayat">
    <div className="ledger-stack" data-node-id="ledger-saring">
      <div className="ledger-line">
        <label className="ledger-line ledger-search">
          <Icon name="search" />
          <input type="search" placeholder="Cari transaksi" aria-label="Cari transaksi" value={filter.search} onChange={e => update({ search: e.target.value })} style={{ flex: 1, minWidth: 0, background: 'transparent', border: 0, outline: 0, fontSize: 'var(--text-body-md)' }} />
        </label>
        <button className="ledger-filter" type="button" aria-label="Filter transaksi" aria-haspopup="dialog" data-action="filter" data-state={active ? 'active' : 'off'} onClick={() => setOpen(true)}><Icon name="sliders-horizontal" /></button>
        <button className="ledger-fab" type="button" aria-label="Catat transaksi" data-action="transaksi-baru" onClick={add}><Icon name="plus" size={25} /></button>
      </div>
      <Toggle value={filter.kind} all set={kind => update({ kind })} />
      {active && <button type="button" className="ledger-choice ledger-line" data-action="hapus-filter" style={{ justifyContent: 'center' }} onClick={() => update({ range: null })}>
        {range.category || 'Semua kategori'} · {shortest(range.start)} – {shortest(range.end)} <Icon name="x" size={16} />
      </button>}
    </div>
    {open && <Filters month={month} close={() => setOpen(false)} value={range} names={[...Object.keys(categories), ...custom.map(item => item.name)]} apply={next => { update({ range: next }); setOpen(false) }} />}
    {dates.map(date => {
      const group = visible.filter(item => item.date === date)
      const net = total(group, 'in') - total(group, 'out')
      return <section key={date} style={{ marginTop: 'var(--space-16)' }}>
        <div className="ledger-between" style={{ gap: 'var(--space-8)', minHeight: 32, marginBottom: 'var(--space-4)' }}>
          <strong style={{ fontSize: 'var(--text-body-md)', letterSpacing: 'var(--tracking-heading)' }}>{dayName(date)}</strong>
          <span className="ledger-muted">{net > 0 && '+'}{money(net, hidden)}</span>
        </div>
        <Rows rows={group} detail={detail} hidden={hidden} />
      </section>
    })}
    {!dates.length && <div className="ledger-empty">
      <Icon name="search" size={32} />
      <Heading>Transaksi tidak ditemukan</Heading>
      {(active || filter.search || filter.kind) && <button className="ledger-text" type="button" data-action="reset-pencarian" onClick={() => setFilter(emptyFilter)}>Hapus pencarian dan filter</button>}
    </div>}

  </section>
}

const shades = ['primary', 'focus-ring', 'blue', 'violet', 'yellow', 'pink', 'turquoise']
function Analysis({ records, earned, spent, hidden, inspect }) {
  const [kind, setKind] = useState('out')
  const sum = kind === 'out' ? spent : earned
  const groups = [...new Set(records.filter(row => row.kind === kind).map(row => row.category))].map(name => {
    const matches = records.filter(row => row.category === name && row.kind === kind)
    return { name, amount: total(matches, kind) }
  }).sort((a, b) => b.amount - a.amount)
  let angle = 0
  const slices = groups.map((group, i) => {
    const start = angle
    angle += 360 * group.amount / sum
    return 'var(--color-' + shades[i % shades.length] + ') ' + start + 'deg ' + angle + 'deg'
  })
  const share = earned ? Math.round(spent / earned * 100) : 0
  return <section data-node-id="ledger-analisis">
    <div data-node-id="ledger-rekap" className="ledger-green ledger-stack">
      <div className="ledger-between" style={{ flexWrap: 'wrap', gap: 'var(--space-4)' }}>
        <span style={{ color: 'var(--color-mint)' }}>Sisa uang</span>
        <strong style={{ fontSize: 'var(--text-body-lg)', letterSpacing: 'var(--tracking-display)' }}>{money(earned - spent, hidden)}</strong>
      </div>
      <div className="ledger-totals" style={{ display: 'grid', borderTop: '1px solid color-mix(in srgb, var(--color-mint) 20%, transparent)', paddingTop: 'var(--space-12)' }}>
        <Metric incoming amount={earned} hidden={hidden} /><Metric amount={spent} hidden={hidden} />
      </div>
      {earned > 0 && <div className="ledger-line">
        <div className="ledger-track" style={{ background: 'color-mix(in srgb, var(--color-mint) 25%, transparent)' }}>
          <div style={{ background: 'var(--color-lime)', width: Math.min(100, share) + '%', height: '100%', borderRadius: 'inherit' }} />
        </div>
        <span style={{ fontSize: 'var(--text-label-sm)' }}>{share}% terpakai</span>
      </div>}
    </div>
    <Reminder earned={earned} spent={spent} limit={0} />
    <div className="ledger-stack" data-node-id="ledger-porsi" style={{ marginTop: 'var(--space-24)' }}>
      <Heading>Rincian per kategori</Heading>
      <Toggle value={kind} set={setKind} />
      {groups.length ? <>
        <div className="ledger-chart">
          <div role="img" aria-label={'Proporsi ' + (kind === 'out' ? 'pengeluaran' : 'pemasukan') + ' per kategori'} style={{ borderRadius: 'var(--radius-pill)', aspectRatio: '1', background: 'conic-gradient(' + slices.join(', ') + ')', display: 'grid', placeItems: 'center' }}>
            <div style={{ width: '69%', height: '69%', background: 'var(--color-canvas)', borderRadius: 'inherit', display: 'grid', placeContent: 'center', textAlign: 'center' }}>
              <strong style={{ fontSize: 'var(--text-heading-sm)', lineHeight: 'var(--leading-tight)' }}>{groups.length}</strong>
              <span className="ledger-muted">kategori</span>
            </div>
          </div>
          <div>
            {groups.map((group, i) => <button type="button" className="ledger-line ledger-legend" key={group.name} data-action="rincian-kategori" onClick={() => inspect(kind, group.name)}>
              <span style={{ width: 10, height: 10, borderRadius: 'var(--radius-pill)', background: 'var(--color-' + shades[i % shades.length] + ')', flexShrink: 0 }} />
              <span style={{ flex: 1, textAlign: 'left', overflowWrap: 'anywhere' }}><strong>{group.name}</strong>
                <span className="ledger-muted" style={{ display: 'block' }}>{money(group.amount, hidden)}</span></span>
              <strong>{Math.round(group.amount / sum * 100)}%</strong>
            </button>)}
          </div>
        </div>
      </> : <p className="ledger-muted">Belum ada transaksi untuk pilihan ini.</p>}
    </div>
  </section>
}

function Receipt({ item, edit, remove, hidden, synced }) {
  const [confirm, setConfirm] = useState(false)
  const incoming = item.kind === 'in'
  return <section className="ledger-stack" data-node-id="ledger-detail">
    <div className="ledger-receipt">
      <Tag name={item.category} custom={item.badge} />
      <strong className="ledger-muted" style={{ marginTop: 'var(--space-12)' }}>{incoming ? 'Pemasukan' : 'Pengeluaran'}</strong>
      <div className="ledger-title" style={{ fontWeight: 'var(--weight-bold)', letterSpacing: 'var(--tracking-display)', marginBlock: 'var(--space-4)' }}>{incoming ? '+' : '−'}{money(item.amount, hidden)}</div>
      <span className="ledger-muted">{dayName(item.date)} · {item.time} WIB</span>
      <div className="ledger-stack" style={{ width: '100%', borderTop: '1px dashed var(--color-border)', marginTop: 'var(--space-24)', paddingTop: 'var(--space-24)' }}>
        <Fact label="Kategori" value={item.category} />
        <Fact label="Tanggal" value={Number(item.date.slice(8)) + ' ' + monthName(item.date.slice(0, 7))} />
        <Fact label="Catatan" value={item.note || '—'} />
        <Fact label="Status" value={synced ? 'Tersinkron' : 'Tersimpan lokal'} />
      </div>
    </div>
    <button type="button" className="ledger-solid ledger-line" style={{ justifyContent: 'center' }} data-action="ubah" onClick={edit}><Icon name="pencil" size={18} />Edit transaksi</button>
    <button type="button" className="ledger-text ledger-remove" data-action="hapus" onClick={() => setConfirm(true)}>Hapus transaksi</button>
    {confirm && <Sheet title="Hapus transaksi?" close={() => setConfirm(false)}>
      <div className="ledger-stack">
        <span>Catatan ini akan dihapus dari riwayat dan saldo akan dihitung ulang.</span>
        <div className="ledger-pair">
          <button type="button" className="ledger-choice" data-action="batal-hapus" onClick={() => setConfirm(false)}>Batal</button>
          <button type="button" className="ledger-solid ledger-danger" data-action="konfirmasi-hapus" onClick={remove}>Ya, hapus</button>
        </div>
      </div>
    </Sheet>}
  </section>
}

function Fact({ label, value }) {
  return <div className="ledger-between" style={{ gap: 'var(--space-16)', alignItems: 'baseline' }}>
    <span className="ledger-muted">{label}</span>
    <strong style={{ textAlign: 'right', maxWidth: '65%', overflowWrap: 'anywhere' }}>{value}</strong>
  </div>
}

const swatches = { mint: 'Hijau', yellow: 'Kuning', blue: 'Biru', pink: 'Merah muda', violet: 'Ungu', lime: 'Limau' }
const symbols = { coffee: 'Kopi', 'heart-pulse': 'Kesehatan', 'graduation-cap': 'Pendidikan', 'paw-print': 'Peliharaan', plane: 'Liburan', house: 'Rumah', dumbbell: 'Olahraga', gamepad: 'Gim', bus: 'Bus', shirt: 'Pakaian' }

function CategoryForm({ close, save, custom, kind }) {
  const [name, setName] = useState('')
  const [icon, setIcon] = useState('coffee')
  const [color, setColor] = useState('mint')
  const trimmed = name.trim()
  const exists = [...Object.keys(categories), ...custom.map(row => row.name)].some(key => key.toLowerCase() === trimmed.toLowerCase()) || trimmed in categories
  function submit(event) {
    event.preventDefault()
    if (trimmed && !exists) save({ name: trimmed, kind, badge: [icon, color] })
  }
  return <Sheet title="Tambah kategori" close={close}>
    <form className="ledger-stack" data-node-id="ledger-tambah-kategori" onSubmit={submit}>
      <div className="ledger-line">
        <Tag custom={[icon, color]} />
        <input aria-label="Nama kategori" className="ledger-input" placeholder="Nama kategori" value={name} maxLength={24} onChange={e => setName(e.target.value)} required />
      </div>
      {exists && <span role="alert" style={{ color: 'var(--color-danger)' }}>Nama kategori sudah digunakan.</span>}
      <strong>Ikon</strong>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 'var(--space-8)' }}>
        {Object.keys(symbols).map(key => <button className="ledger-choice" type="button" key={key} data-action="pilih-ikon" aria-pressed={key === icon} aria-label={symbols[key]} onClick={() => setIcon(key)}><Icon name={key} /></button>)}
      </div>
      <strong>Warna</strong>
      <div className="ledger-between">
        {Object.keys(swatches).map(key => <button type="button" key={key} className="ledger-swatch" aria-label={swatches[key]} aria-pressed={key === color} data-action="pilih-warna" onClick={() => setColor(key)} style={{ background: 'var(--color-' + key + ')' }}>{key === color && <Icon name="check" />}</button>)}
      </div>
      <button className="ledger-solid" type="submit" data-action="simpan-kategori" disabled={!trimmed || exists}>Simpan kategori</button>
    </form>
  </Sheet>
}

function CategoryList({ records, custom, save, inspect }) {
  const [kind, setKind] = useState('out')
  const [open, setOpen] = useState(false)
  const names = categoryNames(kind, custom)
  return <section className="ledger-stack" data-node-id="ledger-kelola-kategori">
    <Toggle value={kind} set={setKind} />
    <div>{names.map(name => {
      const count = records.filter(row => row.category === name && row.kind === kind).length
      return <button type="button" className="ledger-menu ledger-line" key={name} data-action="transaksi-kategori" onClick={() => inspect(kind, name)} style={{ minHeight: 74 }}>
        <Tag name={name} custom={custom.find(row => row.name === name)?.badge} />
        <span style={{ flex: 1, textAlign: 'left', fontSize: 'var(--text-body-md)', fontWeight: 'var(--weight-semibold)', overflowWrap: 'anywhere' }}>{name}</span>
        <span className="ledger-muted">{count} transaksi</span>
        <Icon name="chevron-right" size={18} />
      </button>
    })}</div>
    <button type="button" className="ledger-solid ledger-line" data-action="tambah-kategori" onClick={() => setOpen(true)} style={{ justifyContent: 'center' }}><Icon name="plus" />Tambah kategori</button>
    {open && <CategoryForm kind={kind} custom={custom} close={() => setOpen(false)} save={entry => { save(entry); setOpen(false) }} />}
  </section>
}

function categoryNames(kind, custom) {
  const defaults = kind === 'out' ? expense : income
  return [...custom.filter(entry => entry.kind === kind).map(entry => entry.name), ...defaults]
}

function Menu({ icon, tone, label, hint, onClick, action }) {
  return <button className="ledger-menu ledger-line" type="button" data-action={action} onClick={onClick} style={{ minHeight: 68 }}>
    <Tag custom={[icon, tone]} small />
    <span style={{ textAlign: 'left', flex: 1, minWidth: 0 }}>
      <span style={{ fontWeight: 'var(--weight-medium)', fontSize: 'var(--text-body-md)' }}>{label}</span>
      {hint && <span style={{ display: 'block' }} className="ledger-muted">{hint}</span>}
    </span>
    <Icon name="chevron-right" size={18} />
  </button>
}

function Avatar({ name }) {
  return <span style={{ display: 'grid', placeItems: 'center', flexShrink: 0, width: 60, height: 60, borderRadius: 'var(--radius-pill)', color: 'var(--color-primary-active)', background: 'var(--color-lime)', fontSize: 'var(--text-body-lg)', fontWeight: 'var(--weight-bold)' }}>
    {name.split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase()}
  </span>
}

function Settings({ profile, go, hidden, toggle, budget, synced, sync, logout }) {
  const [modal, setModal] = useState('')
  return <section data-node-id="ledger-setelan" className="ledger-stack">
    <button type="button" data-action="buka-profil" className="ledger-green ledger-line ledger-profile" onClick={() => go(profile ? 'profil' : 'masuk')}>
      {profile ? <Avatar name={profile.name} /> : <Icon name="circle-user-round" size={46} />}
      <span style={{ flex: 1, minWidth: 0, textAlign: 'left', overflowWrap: 'anywhere' }}>
        <strong style={{ display: 'block', fontSize: 'var(--text-body-lg)', letterSpacing: 'var(--tracking-display)' }}>{profile ? profile.name : 'Masuk ke akun'}</strong>
        <span style={{ color: 'var(--color-mint)' }}>{profile ? profile.email : 'Simpan dan sinkronkan catatan'}</span>
      </span>
      <Icon name="chevron-right" />
    </button>
    <div data-node-id="ledger-uang">
      <Heading>Keuangan</Heading>
      <Menu action="buka-kategori" icon="shapes" tone="yellow" label="Kategori transaksi" onClick={() => go('kategori')} />
      <Menu action="buka-batas" icon="gauge" tone="blue" label="Batas pengeluaran" hint={budget.amount ? money(budget.amount, hidden) + (budget.daily ? ' per hari' : ' per bulan') : 'Belum diatur'} onClick={() => go('batas')} />
      <Menu action="buka-ekspor" icon="download" tone="mint" label="Ekspor data" hint="Unduh transaksi dalam format CSV" onClick={() => go('ekspor')} />
    </div>
    <div data-node-id="ledger-privasi">
      <Heading>Privasi dan data</Heading>
      <button type="button" className="ledger-menu ledger-line" role="switch" aria-checked={hidden} data-action="privasi" onClick={toggle} style={{ minHeight: 68 }}>
        <Tag custom={['eye-off', 'pink']} small />
        <span style={{ textAlign: 'left', flex: 1, fontSize: 'var(--text-body-md)', fontWeight: 'var(--weight-medium)' }}>Sembunyikan nominal</span>
        <span className="ledger-toggle"><span /></span>
      </button>
      <Menu action="buka-sinkronisasi" icon={synced ? 'cloud-check' : 'cloud-off'} tone="violet" label="Sinkronisasi" hint={synced ? 'Semua catatan tersinkron' : 'Tersimpan di perangkat'} onClick={() => setModal('Sinkronisasi')} />
    </div>
    {profile ? <button className="ledger-text ledger-remove ledger-line" type="button" data-action="keluar" style={{ justifyContent: 'center' }} onClick={() => setModal('Keluar dari akun?')}><Icon name="log-out" size={18} />Keluar dari akun</button> :
      <button type="button" className="ledger-text" data-action="daftar" onClick={() => go('daftar')}>Buat akun</button>}
    {modal && <Sheet title={modal} close={() => setModal('')}>
      {modal === 'Sinkronisasi' ? <div className="ledger-stack">
        <span>{synced ? 'Semua transaksi sudah tersinkron. Saat offline, transaksi baru akan menunggu koneksi.' : 'Catatan masih ada di perangkat. Masuk dan aktifkan koneksi untuk menyinkronkan transaksi.'}</span>
        <span className="ledger-muted">Simulasi koneksi untuk prototipe</span>
        <button className="ledger-solid" type="button" data-action="ubah-koneksi" onClick={() => { setModal(''); if (profile) sync(); else go('masuk') }}>{!profile ? 'Masuk' : synced ? 'Coba mode offline' : 'Sambungkan kembali'}</button>
      </div> : <div className="ledger-stack">
        <span>Kamu tetap bisa mencatat transaksi di perangkat ini.</span>
        <div className="ledger-pair"><button className="ledger-choice" type="button" onClick={() => setModal('')} data-action="batal-keluar">Batal</button><button type="button" className="ledger-solid ledger-danger" data-action="konfirmasi-keluar" onClick={logout}>Keluar</button></div>
      </div>}
    </Sheet>}
  </section>
}

function Budget({ budget, records, save, hidden }) {
  const [daily, setDaily] = useState(budget.daily)
  const [amount, change] = useState(budget.amount)
  const spent = total(records.filter(row => daily ? row.date === today : row.date.startsWith(currentMonth)), 'out')
  const ratio = amount ? Math.floor(100 * spent / amount) : 0
  const quick = daily ? [50000, 100000, 150000] : [3000000, 5000000, 7500000]
  function select(value) {
    if (value === daily) return
    setDaily(value)
    change(value === budget.daily ? budget.amount : 0)
  }
  return <form data-node-id="ledger-anggaran" className="ledger-stack" onSubmit={e => { e.preventDefault(); if (amount) save({ amount, daily }) }}>
    <div className="ledger-switcher">
      <button type="button" className="ledger-segment" data-action="harian" aria-pressed={daily} onClick={() => select(true)}>Harian</button>
      <button type="button" className="ledger-segment" data-action="bulanan" aria-pressed={!daily} onClick={() => select(false)}>Bulanan</button>
    </div>
    <div className="ledger-green ledger-stack" data-node-id="ledger-sisa-batas">
      <span style={{ color: 'var(--color-mint)' }}>{daily ? 'Pengeluaran hari ini' : 'Pengeluaran bulan ini'}</span>
      <strong className="ledger-title">{money(spent, hidden)}</strong>
      {amount > 0 && <>
        <div style={{ height: 12, background: 'color-mix(in srgb, var(--color-canvas) 25%, transparent)', borderRadius: 'var(--radius-pill)' }}>
          <div style={{ width: Math.min(ratio, 100) + '%', background: ratio >= 80 ? 'var(--color-yellow)' : 'var(--color-lime)', height: '100%', borderRadius: 'inherit' }} />
        </div>
        <div className="ledger-between" style={{ flexWrap: 'wrap' }}><span>{ratio}% terpakai</span><strong>{spent > amount ? 'Lebih ' : 'Sisa '}{money(Math.abs(amount - spent), hidden)}</strong></div>
      </>}
    </div>
    <label className="ledger-field">Batas {daily ? 'per hari' : 'per bulan'} (Rp)
      <input className="ledger-input" inputMode="numeric" placeholder="Masukkan nominal" value={amount ? number.format(amount) : ''} onChange={e => change(price(e.target.value))} required />
    </label>
    <div className="ledger-thirds">
      {quick.map(value => <button className="ledger-choice" key={value} type="button" aria-pressed={amount === value} data-action="pilih-batas" onClick={() => change(value)} style={{ fontSize: 'var(--text-label-sm)' }}>{money(value)}</button>)}
    </div>
    <div className="ledger-soft ledger-line">
      <Icon name="bell" /><span>Pengingat muncul di halaman utama saat pengeluaran mencapai 80% dari batas{amount ? ', yaitu ' + money(Math.ceil(amount * .8), hidden) : ''}.</span>
    </div>
    <button type="submit" className="ledger-solid" data-action="simpan-batas" disabled={!amount}>Simpan batas</button>
    {budget.amount > 0 && <button type="button" data-action="hapus-batas" className="ledger-text ledger-remove" onClick={() => save({ daily, amount: 0 })}>Hapus batas</button>}
  </form>
}

function csvField(value) {
  const text = String(value)
  const safe = /^[\s]*[=+@-]/.test(text) ? "'" + text : text
  return '"' + safe.replace(/"/g, '""') + '"'
}

function ExportData({ records, hidden, month }) {
  const [range, change] = useState(rangeFor(month))
  const [kind, setKind] = useState('')
  const rows = records.filter(row => inRange(row, range) && (!kind || kind === row.kind))
  const lines = rows.map(row => [row.date, row.kind === 'in' ? 'Pemasukan' : 'Pengeluaran', row.category, row.amount, row.note].map(csvField).join(','))
  const csv = '\uFEFFTanggal,Jenis,Kategori,Nominal,Catatan\r\n' + lines.join('\r\n')
  const ready = range.start && range.end && range.start <= range.end && range.end <= today && rows.length > 0
  return <section className="ledger-stack" data-node-id="ledger-ekspor">
    <div className="ledger-soft ledger-line">
      <Tag custom={['file-spreadsheet', 'mint']} />
      <div><strong style={{ fontSize: 'var(--text-body-md)' }}>File CSV</strong><div className="ledger-muted">Bisa dibuka di Excel dan Google Sheets.</div></div>
    </div>
    <Period range={range} change={change} />
    <Toggle value={kind} set={setKind} all />
    <div className="ledger-receipt" data-node-id="ledger-ringkasan-ekspor">
      <span className="ledger-muted">Ringkasan ekspor</span>
      <strong className="ledger-title" style={{ marginBlock: 'var(--space-12)' }}>{rows.length} transaksi</strong>
      <div className="ledger-stack" style={{ width: '100%', borderTop: '1px dashed var(--color-border)', paddingTop: 'var(--space-16)' }}>
        <Fact label="Pemasukan" value={money(total(rows, 'in'), hidden)} />
        <Fact label="Pengeluaran" value={money(total(rows, 'out'), hidden)} />
      </div>
    </div>
    {ready ? <a className="ledger-solid ledger-line" data-action="unduh-csv" download={'catat-duit-' + range.start + '-' + range.end + '.csv'} href={'data:text/csv;charset=utf-8,' + encodeURIComponent(csv)} style={{ justifyContent: 'center', textDecoration: 'none' }}><Icon name="download" />Unduh CSV</a> : <span role="status" className="ledger-muted">Pilih rentang tanggal yang berisi transaksi.</span>}
  </section>
}


const exampleProfile = { name: 'Nadia Putri', email: 'nadia@example.com' }
const emptyFilter = { search: '', kind: '', range: null }
const roots = ['catat', 'riwayat', 'analisis', 'pengaturan']
const accountModes = ['masuk', 'daftar', 'pulihkan']
const titles = {
  riwayat: 'Riwayat', analisis: 'Analisis', pengaturan: 'Pengaturan', kategori: 'Kategori transaksi',
  batas: 'Batas pengeluaran', ekspor: 'Ekspor data', profil: 'Profil saya', transaksi: 'Catat transaksi',
  detail: 'Detail transaksi', edit: 'Edit transaksi'
}

function Account({ mode, go, profile, save }) {
  const editing = mode === 'profil'
  const reset = mode === 'pulihkan'
  const register = mode === 'daftar'
  const [name, setName] = useState(editing ? profile.name : '')
  const [email, setEmail] = useState(editing ? profile.email : '')
  const [password, setPassword] = useState('')
  const [visible, show] = useState(false)
  const [sent, setSent] = useState(false)
  const needsName = editing || register
  const valid = (!needsName || name.trim()) && email.trim() && (editing || reset || password.length >= 8)
  function submit(e) {
    e.preventDefault()
    if (!valid) return
    if (reset) setSent(true)
    else save({ name: name.trim() || exampleProfile.name, email: email.trim() })
  }
  return <section data-node-id="ledger-akun" className="ledger-stack">
    {editing ? <div className="ledger-green ledger-stack" style={{ alignItems: 'center' }}>
      <Avatar name={name.trim() || profile.name} />
      <Heading>{name.trim() || profile.name}</Heading>
      <span style={{ color: 'var(--color-mint)' }}>{profile.email}</span>
    </div> : <>
      <div className="ledger-green ledger-account" style={{ position: 'relative', isolation: 'isolate', overflow: 'clip', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 'var(--space-8)', minHeight: 134, alignItems: 'flex-start' }}>
        <span style={{ display: 'flex', color: 'var(--color-lime)' }}><Icon name={reset ? 'key-round' : 'wallet'} size={28} /></span>
        <strong className="ledger-title" style={{ lineHeight: 'var(--leading-tight)', letterSpacing: 'var(--tracking-display)' }}>Catat Duit</strong>
        <MoneyArt />
      </div>
      <h1 className="ledger-title" style={{ margin: 'var(--space-8) 0 0', letterSpacing: 'var(--tracking-display)' }}>{sent ? 'Cek emailmu' : reset ? 'Lupa kata sandi?' : register ? 'Buat akun' : 'Masuk ke akun'}</h1>
      <span style={{ color: 'var(--color-text-muted)', overflowWrap: 'anywhere' }}>{sent ? 'Simulasi pengiriman tautan ke ' + email + '. Gunakan tautan itu untuk membuat kata sandi baru.' : reset ? 'Masukkan email akunmu untuk mendapatkan tautan pemulihan.' : register ? 'Simpan catatanmu agar bisa dibuka lagi saat ganti ponsel.' : 'Lanjutkan mencatat dari perangkat mana pun.'}</span>
    </>}
    {!sent && <form className="ledger-stack" onSubmit={submit} autoComplete="off">
      {needsName && <label className="ledger-field">Nama lengkap
        <input className="ledger-input" placeholder="Nama kamu" value={name} onChange={event => setName(event.target.value)} maxLength={48} required />
      </label>}
      <label className="ledger-field">Email
        <input type="email" className="ledger-input" placeholder="nama@contoh.com" value={email} onChange={event => setEmail(event.target.value)} required />
      </label>
      {!editing && !reset && <div className="ledger-field"><label htmlFor="password">Kata sandi</label>
        <div className="ledger-line ledger-search" style={{ fontWeight: 'var(--weight-regular)' }}>
          <input type={visible ? 'text' : 'password'} id="password" placeholder="Minimal 8 karakter" minLength={8} value={password} onChange={event => setPassword(event.target.value)} autoComplete="new-password" required style={{ flex: 1, minWidth: 0, outline: 0, border: 0, background: 'transparent', fontSize: 'var(--text-body-md)' }} />
          <button type="button" data-action="lihat-sandi" aria-label="Tampilkan kata sandi" aria-pressed={visible} onClick={() => show(!visible)} style={{ display: 'grid', placeItems: 'center', width: 44, height: 44 }}><Icon name={visible ? 'eye-off' : 'eye'} /></button>
        </div>
      </div>}
      {mode === 'masuk' && <button type="button" className="ledger-text" style={{ alignSelf: 'end' }} data-action="lupa-sandi" onClick={() => go('pulihkan')}>Lupa kata sandi?</button>}
      {!editing && <span className="ledger-muted">Mode demo · Gunakan data contoh.</span>}
      <button type="submit" disabled={!valid} className="ledger-solid" data-action="lanjut-akun">{editing ? 'Simpan perubahan' : reset ? 'Kirim tautan' : register ? 'Daftar' : 'Masuk'}</button>
    </form>}
    {!editing && <div style={{ textAlign: 'center' }}>
      {mode === 'masuk' ? <>Belum punya akun? <button type="button" className="ledger-text" data-action="daftar" onClick={() => go('daftar')}>Daftar</button></> :
        <button type="button" className="ledger-text" data-action="ke-masuk" onClick={() => go('masuk')}>Kembali ke halaman masuk</button>}
    </div>}
  </section>
}


function Reminder({ spent, earned, limit }) {
  const byLimit = limit > 0 && limit < earned
  const base = byLimit ? limit : earned
  if (!spent || spent < base * 0.8) return null
  const over = spent > base
  return <aside role="status" data-node-id="ledger-peringatan" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)', padding: 'var(--space-12)', marginTop: 'var(--space-12)', borderRadius: 'var(--radius-control)', background: over ? 'var(--color-danger-soft)' : 'var(--color-warning-soft)', color: over ? 'var(--color-danger)' : 'var(--color-warning)' }}>
    <Icon name="triangle-alert" />
    <span>Pengeluaran sudah {over ? 'melebihi' : 'mencapai ' + Math.floor(spent / base * 100) + '% dari'} {byLimit ? 'batas bulanan' : 'pemasukan bulan ini'}.</span>
  </aside>
}


export default function Ledger({ start }) {
  const [records, setRecords] = useState(initial)
  const [screen, setScreen] = useState(start)
  const [date, setDate] = useState(today)
  const [hidden, setHidden] = useState(false)
  const [budget, setBudget] = useState({ amount: 5000000, daily: false })
  const [picker, setPicker] = useState(false)
  const [selected, setSelected] = useState(start === 'detail' ? initial[0] : null)
  const [origin, setOrigin] = useState(start === 'detail' ? 'riwayat' : 'catat')
  const [filter, setFilter] = useState(emptyFilter)
  const [notice, setNotice] = useState('')
  const [custom, setCustom] = useState([])
  const [profile, setProfile] = useState(accountModes.includes(start) ? null : exampleProfile)
  const [online, setOnline] = useState(true)
  const synced = Boolean(profile && online)
  const scroller = useRef(null)
  const nextId = useRef(1)
  const month = date.slice(0, 7)
  const sorted = [...records].sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time))
  const rows = sorted.filter(item => item.date.startsWith(month))
  const daily = rows.filter(item => item.date === date)
  const earned = total(rows, 'in')
  const spent = total(rows, 'out')
  const main = roots.includes(screen)
  const auth = accountModes.includes(screen)
  useEffect(() => {
    if (!notice) return
    const timeout = setTimeout(() => setNotice(''), 2300)
    return () => clearTimeout(timeout)
  }, [notice])
  function go(next, message = '') {
    setNotice(message)
    setScreen(next)
    scroller.current.scrollTop = 0
  }
  function back() {
    if (screen === 'edit') go('detail')
    else if (screen === 'detail' || screen === 'transaksi') go(origin)
    else if (screen === 'pulihkan' || screen === 'daftar') go('masuk')
    else go('pengaturan')
  }
  function toggle() { setHidden(value => !value) }
  function detail(item) {
    setOrigin(screen)
    setSelected(item)
    go('detail')
  }
  function add() {
    setSelected(null)
    setOrigin(screen)
    go('transaksi')
  }
  function inspect(kind, category) {
    const range = rangeFor(month)
    setFilter({ search: '', kind, range: { ...range, category } })
    go('riwayat')
  }
  function save(item) {
    const entry = { ...item, badge: custom.find(c => c.name === item.category)?.badge }
    if (item.id) {
      setRecords(list => list.map(row => row.id === item.id ? entry : row))
    } else {
      const time = new Intl.DateTimeFormat('id-ID', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date())
      entry.id = 'new-' + nextId.current++
      entry.time = time
      setRecords(list => [entry, ...list])
    }
    setDate(item.date)
    setFilter(emptyFilter)
    go(origin, item.id ? 'Transaksi diperbarui' : 'Transaksi tersimpan')
  }
  function remove() {
    setRecords(list => list.filter(item => item.id !== selected.id))
    setSelected(null)
    go(origin, 'Transaksi dihapus')
  }
  function saveProfile(next) {
    setProfile(next)
    if (screen === 'profil') go('pengaturan', 'Profil diperbarui')
    else {
      setOnline(true)
      go('catat', screen === 'masuk' ? 'Berhasil masuk' : 'Akun demo dibuat')
    }
  }
  const choose = () => setPicker(true)
  return <div data-node-id="ledger-surface" style={{ minHeight: '100dvh', background: 'var(--color-surface-muted)', color: 'var(--color-text)', fontFamily: 'var(--font-body)', fontSize: 'var(--text-body-sm)', lineHeight: 'var(--leading-normal)' }}>
    <div className="ledger-app" style={{ display: 'flex', flexDirection: 'column', position: 'relative', width: '100%', maxWidth: 500, height: '100dvh', marginInline: 'auto', background: 'var(--color-canvas)' }}>
      <main className="ledger-gutter" ref={scroller} style={{ overflowY: 'auto', overscrollBehavior: 'contain', flex: 1, minHeight: 0, paddingBottom: screen === 'catat' ? 'var(--space-8)' : 'var(--space-32)' }}>
        {screen === 'catat' ? <Header month={month} choose={choose} /> :
          <BarTitle title={titles[screen]} back={main ? null : back} action={
            screen === 'riwayat' || screen === 'analisis' ? <MonthButton month={month} choose={choose} /> :
            auth ? <button type="button" className="ledger-text" data-action="lewati" onClick={() => go('catat')}>Nanti saja</button> : null
          } />}
        {screen === 'catat' && <>
          <Balance earned={earned} spent={spent} hidden={hidden} toggle={toggle} add={add} />
          <Reminder earned={earned} spent={spent} limit={budget.daily ? 0 : budget.amount} />
          {budget.daily && budget.amount > 0 && total(daily, 'out') >= budget.amount * .8 && <aside className="ledger-soft ledger-line" role="status"><Icon name="bell" />Pengeluaran {date === today ? 'hari ini' : shortest(date)} sudah mencapai {Math.floor(total(daily, 'out') / budget.amount * 100)}% dari batas harian.</aside>}
          {!synced && <button type="button" className="ledger-text ledger-line" data-action="status-sinkronisasi" onClick={() => go(profile ? 'pengaturan' : 'daftar')}><Icon name="cloud-off" size={18} />{profile ? 'Offline · Menunggu koneksi' : 'Buat akun untuk menyimpan catatan'}</button>}
          <Trend records={records} date={date} select={setDate} hidden={hidden} />
          <section data-node-id="ledger-transaksi">
            <div className="ledger-between" style={{ marginTop: 'var(--space-8)', gap: 'var(--space-8)' }}>
              <Heading>{date === today ? 'Transaksi hari ini' : dayName(date)}</Heading>
              <button type="button" className="ledger-link" data-action="lihat-semua" onClick={() => { setFilter(emptyFilter); go('riwayat') }} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', minHeight: 44, flexShrink: 0, color: 'var(--color-primary)', fontWeight: 'var(--weight-semibold)' }}>Lihat semua <Icon name="chevron-right" size={16} /></button>
            </div>
            <Rows rows={daily} hidden={hidden} detail={detail} />
          </section>
        </>}
        {screen === 'riwayat' && <History records={sorted} hidden={hidden} detail={detail} month={month} custom={custom} filter={filter} setFilter={setFilter} add={add} />}
        {screen === 'analisis' && <>
          <Analysis records={rows} earned={earned} spent={spent} hidden={hidden} inspect={inspect} />
          <Trend records={records} date={date} select={setDate} hidden={hidden} />
        </>}
        {screen === 'pengaturan' && <Settings profile={profile} go={go} hidden={hidden} toggle={toggle} budget={budget} synced={synced} sync={() => { setOnline(!online); setNotice(online ? 'Mode offline aktif' : 'Catatan tersinkron') }} logout={() => { setProfile(null); go('masuk') }} />}
        {screen === 'kategori' && <CategoryList records={rows} custom={custom} inspect={inspect} save={entry => { setCustom(list => [...list, entry]); setNotice('Kategori ditambahkan') }} />}
        {screen === 'batas' && <Budget budget={budget} records={records} hidden={hidden} save={value => { setBudget(value); setDate(today); go('catat', value.amount ? 'Batas disimpan' : 'Batas dihapus') }} />}
        {screen === 'ekspor' && <ExportData records={sorted} month={month} hidden={hidden} />}
        {(auth || screen === 'profil') && <Account key={screen} mode={screen} go={go} profile={profile} save={saveProfile} />}
        {(screen === 'transaksi' || screen === 'edit') && <Editor item={selected} day={date} save={save} custom={custom} />}
        {screen === 'detail' && <Receipt item={selected} hidden={hidden} edit={() => go('edit')} remove={remove} synced={synced} />}
      </main>
      {notice && <div className="ledger-toast ledger-line" role="status"><Icon name="circle-check" size={18} />{notice}</div>}
      {main && <nav data-node-id="ledger-navigasi" aria-label="Navigasi utama" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', flexShrink: 0, borderTop: '1px solid var(--color-border-subtle)', background: 'var(--color-canvas)', padding: 'var(--space-4) var(--space-8) calc(var(--space-8) + env(safe-area-inset-bottom))' }}>
        <NavTab name="Catat" icon="house" active={screen} go={go} />
        <NavTab name="Riwayat" icon="history" active={screen} go={go} />
        <NavTab name="Analisis" icon="chart-pie" active={screen} go={go} />
        <NavTab name="Pengaturan" icon="settings" active={screen} go={go} />
      </nav>}
      {picker && <Sheet title="Pilih bulan" close={() => setPicker(false)}>
        <MonthPicker month={month} select={value => { setDate(monthEnd(value)); setFilter(emptyFilter); setPicker(false); go(screen) }} />
      </Sheet>}
    </div>
  </div>
}

export const css = `
.ledger-app {
  --ledger-shadow: 0 3px 3px -1.5px color-mix(in srgb, var(--color-text) 4%, transparent), 0 1px 1px -0.5px color-mix(in srgb, var(--color-text) 8%, transparent), 0 0 0 1px color-mix(in srgb, var(--color-text) 4%, transparent);
  --ledger-shadow-raised: 0 32px 32px -16px color-mix(in srgb, var(--color-text) 4%, transparent), 0 16px 16px -8px color-mix(in srgb, var(--color-text) 4%, transparent), 0 12px 12px -6px color-mix(in srgb, var(--color-text) 4%, transparent), 0 1px 1px -0.5px color-mix(in srgb, var(--color-text) 8%, transparent), 0 0 0 1px color-mix(in srgb, var(--color-text) 4%, transparent);
  --ledger-duration: 300ms;
  --ledger-ease: cubic-bezier(0.165, 0.84, 0.44, 1);
}
.ledger-app, .ledger-app * { box-sizing: border-box; }
.ledger-app button, .ledger-app input, .ledger-app select { font: inherit; color: inherit; }
.ledger-app button { margin: 0; padding: 0; background: transparent; border: 0; cursor: pointer; touch-action: manipulation; transition: background-color var(--ledger-duration) var(--ledger-ease), transform var(--ledger-duration) var(--ledger-ease); }
.ledger-app button:active:not(:disabled) { transform: scale(.97); }
.ledger-app button:disabled { opacity: .48; cursor: default; }
.ledger-app :focus-visible { outline: 2px solid var(--color-focus-ring); outline-offset: var(--space-2); }
.ledger-app main { scrollbar-width: none; overflow-x: clip; }
.ledger-app main::-webkit-scrollbar { display: none; }
.ledger-gutter { padding-inline: calc(var(--space-16) + var(--space-4)); }
.ledger-between { display: flex; align-items: center; justify-content: space-between; }
.ledger-calendar-mark { display: flex; }
.ledger-brand { font-size: calc(var(--text-body-lg) + var(--space-2)); }
.ledger-app .ledger-period { background: var(--color-surface-muted); padding-inline: var(--space-12); }
.ledger-app .ledger-period:hover, .ledger-app .ledger-round:hover { background: var(--color-mint); }
.ledger-balance { padding: calc(var(--space-16) + var(--space-4)); }
.ledger-amount { font-size: calc(var(--text-heading-md) - var(--space-2)); }
.ledger-amount[data-long="true"] { font-size: var(--text-heading-sm); }
.ledger-art { transform-origin: right top; transform: scale(.95); }
.ledger-bill { border: 2px solid var(--color-text); box-shadow: 0 var(--space-4) 0 var(--color-primary-active), 0 var(--space-6) 0 var(--color-text); }
.ledger-shine { position: absolute; aspect-ratio: 1; clip-path: polygon(50% 0, 62% 35%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 35%); }
.ledger-rings { color: color-mix(in srgb, var(--color-on-primary) 15%, transparent); border: 1px solid currentColor; box-shadow: 0 0 0 var(--space-12) var(--color-primary), 0 0 0 calc(var(--space-12) + 1px) currentColor, 0 0 0 var(--space-24) var(--color-primary), 0 0 0 calc(var(--space-24) + 1px) currentColor, 0 0 0 36px var(--color-primary), 0 0 0 37px currentColor, 0 0 0 var(--space-48) var(--color-primary), 0 0 0 49px currentColor; }
.ledger-totals { grid-template-columns: 1fr 1fr; gap: var(--space-12); }
.ledger-direction { display: flex; }
.ledger-metric, .ledger-row-title { font-size: var(--text-body-md); }
.ledger-metric[data-long="true"] { font-size: var(--text-label-sm); }
.ledger-price { max-width: 48%; }
.ledger-price[data-wide="true"] { max-width: 64%; font-size: var(--text-label-sm); }
.ledger-trend:has(.ledger-daily[data-wide="true"]) { grid-template-columns: minmax(0, 1fr); }
.ledger-totals:has(.ledger-metric[data-wide="true"]) { grid-template-columns: minmax(0, 1fr); }
.ledger-totals .ledger-metric[data-wide="true"] { font-size: var(--text-body-sm); }
.ledger-amount[data-wide="true"] { font-size: var(--text-body-lg); }
.ledger-totals:has([data-long="true"]) .ledger-direction { display: none; }
.ledger-app .ledger-main-action { background: var(--color-lime); }
.ledger-app .ledger-main-action:hover { background: color-mix(in srgb, var(--color-lime) 80%, var(--color-mint)); }
.ledger-trend { grid-template-columns: 42% 1fr; }
.ledger-daily { font-size: var(--text-heading-sm); }
.ledger-daily[data-long="true"] { font-size: var(--text-body-lg); }
.ledger-app .ledger-bar, .ledger-app .ledger-nav-tab { color: var(--color-text-muted); font-weight: var(--weight-medium); }
.ledger-app .ledger-bar span, .ledger-app .ledger-nav-tab[aria-current] span { background: var(--color-mint); }
.ledger-app .ledger-bar:hover span { background: var(--color-focus-ring); }
.ledger-app .ledger-bar:focus-visible { outline-offset: 0; }
.ledger-app .ledger-bar[aria-pressed="true"], .ledger-app .ledger-nav-tab[aria-current], .ledger-app .ledger-nav-tab:hover { color: var(--color-primary); font-weight: var(--weight-bold); }
.ledger-app .ledger-bar[aria-pressed="true"] span { background: var(--color-primary); }
.ledger-app .ledger-link:hover, .ledger-app .ledger-peek:hover { text-decoration: underline; }
.ledger-app .ledger-row + .ledger-row { border-top: 1px solid var(--color-border-subtle); }
.ledger-app .ledger-row:hover { background: var(--color-surface); }
.ledger-app .ledger-sheet { margin: auto auto 0; border: 0; border-radius: var(--radius-panel) var(--radius-panel) 0 0; }
.ledger-app .ledger-sheet::backdrop { background: color-mix(in srgb, var(--color-text) 44%, transparent); }
.ledger-app .ledger-round { display: grid; place-items: center; width: 44px; height: 44px; border-radius: var(--radius-pill); background: var(--color-surface-muted); }
.ledger-stack, .ledger-field { display: flex; flex-direction: column; gap: var(--space-16); }
.ledger-field { font-weight: var(--weight-medium); gap: var(--space-8); }
.ledger-app .ledger-input { min-width: 0; display: block; width: 100%; padding: var(--space-12); border-radius: var(--radius-control); border: 1px solid var(--color-border); background: var(--color-canvas); font-size: var(--text-body-md); font-weight: var(--weight-regular); min-height: 48px; }
.ledger-app .ledger-input:focus { border-color: var(--color-primary); }
.ledger-app input::placeholder { color: var(--color-text-muted); }
.ledger-numeric { border-bottom: 2px solid var(--color-border); }
.ledger-numeric:focus-within { border-color: var(--color-primary); }
.ledger-app .ledger-segment, .ledger-app .ledger-solid, .ledger-app .ledger-choice { min-height: 44px; font-weight: var(--weight-medium); border-radius: var(--radius-control); }
.ledger-app .ledger-segment { display: flex; align-items: center; justify-content: center; gap: var(--space-4); }
.ledger-app .ledger-segment[aria-pressed="true"] { background: var(--color-canvas); color: var(--color-primary); box-shadow: var(--ledger-shadow); font-weight: var(--weight-semibold); }
.ledger-app .ledger-solid { background: var(--color-primary); color: var(--color-canvas); font-weight: var(--weight-semibold); font-size: var(--text-body-md); min-height: 50px; }
.ledger-app .ledger-solid:hover { background: var(--color-primary-active); }
.ledger-app .ledger-danger, .ledger-app .ledger-danger:hover { background: var(--color-danger); }
.ledger-app .ledger-choice { border: 1px solid var(--color-border-subtle); }
.ledger-app .ledger-choice.ledger-remove { color: var(--color-danger); }
.ledger-app .ledger-choice:hover:not(:disabled) { border-color: var(--color-primary); }
.ledger-app .ledger-choice[aria-pressed="true"] { background: var(--color-positive-soft); color: var(--color-primary-active); border-color: var(--color-primary); font-weight: var(--weight-semibold); }
.ledger-thirds { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-8); }
.ledger-quick { grid-template-columns: repeat(4, minmax(0, 1fr)); }
@media (max-width: 399px) {
  .ledger-art { transform: scale(.85); }
  .ledger-amount { font-size: calc(var(--text-heading-md) - var(--space-4)); }
  .ledger-metric, .ledger-row-title { font-size: var(--text-body-sm); }
  .ledger-trend { grid-template-columns: 42% 1fr; }
  .ledger-daily { font-size: calc(var(--text-heading-sm) - var(--space-2)); }
  .ledger-gutter { padding-inline: var(--space-16); }
  .ledger-balance { padding-inline: var(--space-16); }
  .ledger-brand { font-size: var(--text-body-lg); }
  .ledger-app .ledger-period { padding-inline: var(--space-8); }
}
@media (max-height: 850px) and (min-width: 370px) {
  .ledger-app .ledger-row { line-height: var(--leading-tight); }
  .ledger-balance { padding-block: var(--space-16); }
  .ledger-bar { line-height: var(--leading-tight); }
}
@media (max-width: 369px) {
  .ledger-art { transform: scale(.75); }
  .ledger-amount { font-size: var(--text-heading-sm); }
  .ledger-direction { display: none; }
  .ledger-app .ledger-period, .ledger-app .ledger-segment { font-size: var(--text-label-sm); }
  .ledger-app .ledger-period .ledger-calendar-mark { display: none; }
  .ledger-brand { font-size: calc(var(--text-body-md) + var(--space-2)); }
  .ledger-trend { grid-template-columns: 1fr; }
  .ledger-quick { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ledger-app .ledger-link { font-size: var(--text-label-sm); }
  .ledger-app h2 { overflow-wrap: anywhere; }
  .ledger-app .ledger-row:has(.ledger-price[data-wide="true"]) { flex-wrap: wrap; }
  .ledger-app .ledger-row .ledger-price[data-wide="true"] { max-width: 100%; flex-basis: 100%; }
  .ledger-app .ledger-quick .ledger-choice { min-width: 0; }
}
@media (min-width: 501px) {
  .ledger-app { box-shadow: var(--ledger-shadow); }
  .ledger-app .ledger-sheet { margin: auto; box-shadow: var(--ledger-shadow); border-radius: var(--radius-panel); }
}
@media (prefers-reduced-motion: reduce) {
  .ledger-app button { transition: none; }
  .ledger-app button:hover, .ledger-app button:active:not(:disabled) { transform: none; }
}
.ledger-app { overflow-wrap: anywhere; }
.ledger-app .ledger-numeric { white-space: nowrap; }
.ledger-app .ledger-legend .ledger-muted { font-size: var(--text-label-sm); }
.ledger-app .ledger-chart { border-bottom: 1px solid var(--color-border-subtle); padding-bottom: var(--space-12); }
.ledger-app .ledger-profile { min-height: 116px; }
.ledger-app .ledger-switcher .ledger-segment { overflow-wrap: normal; }
.ledger-line { display: flex; align-items: center; gap: var(--space-12); }
.ledger-title { font-size: var(--text-heading-sm); }
.ledger-subhead { font-size: var(--text-body-lg); }
.ledger-pair { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: var(--space-12); }
.ledger-pair .ledger-input { font-size: var(--text-body-sm); padding-inline: var(--space-8); }
.ledger-switcher { display: flex; padding: var(--space-4); background: var(--color-surface-muted); border-radius: var(--radius-control); }
.ledger-switcher .ledger-segment { flex: 1; }
.ledger-search { min-height: 50px; flex: 1; min-width: 0; border-radius: var(--radius-control); padding-inline: var(--space-12); background: var(--color-surface-muted); }
.ledger-search:focus-within { outline: 2px solid var(--color-focus-ring); }
.ledger-app .ledger-filter { display: grid; place-items: center; width: 50px; height: 50px; background: var(--color-surface-muted); border-radius: var(--radius-control); }
.ledger-app .ledger-filter[data-state="active"], .ledger-app .ledger-filter:hover { color: var(--color-primary); background: var(--color-mint); }
.ledger-app .ledger-fab { flex-shrink: 0; width: 50px; height: 50px; border-radius: var(--radius-control); background: var(--color-primary); color: var(--color-lime); display: grid; place-items: center; box-shadow: var(--ledger-shadow-raised); }
.ledger-app .ledger-fab:hover, .ledger-app .ledger-profile:hover { background: var(--color-primary-active); }
.ledger-app .ledger-muted { color: var(--color-text-muted); font-size: var(--text-body-sm); font-weight: var(--weight-regular); }
.ledger-app .ledger-text { color: var(--color-primary); font-weight: var(--weight-semibold); min-height: 44px; }
.ledger-app .ledger-text:hover { text-decoration: underline; }
.ledger-app .ledger-remove { color: var(--color-danger); }
.ledger-empty { display: grid; justify-items: center; margin-top: var(--space-64); text-align: center; gap: var(--space-16); }
.ledger-app .ledger-green { padding: calc(var(--space-16) + var(--space-4)); border-radius: var(--radius-card); background: var(--color-primary); color: var(--color-canvas); }
.ledger-app .ledger-soft { padding: var(--space-16); background: var(--color-surface-muted); border-radius: var(--radius-control); }
.ledger-app .ledger-receipt { padding: var(--space-32) var(--space-24); margin-block: var(--space-12); text-align: center; display: flex; flex-direction: column; align-items: center; background: var(--color-surface); border-radius: var(--radius-card); border: 1px solid var(--color-border-subtle); }
.ledger-app .ledger-track { height: 8px; flex: 1; border-radius: var(--radius-pill); }
.ledger-app .ledger-chart { display: grid; grid-template-columns: 42% 1fr; align-items: center; gap: var(--space-24); }
.ledger-app .ledger-legend { min-height: 50px; width: 100%; gap: var(--space-8); }
.ledger-app .ledger-menu { width: 100%; min-height: 48px; }
.ledger-app .ledger-menu + .ledger-menu { border-top: 1px solid var(--color-border-subtle); }
.ledger-app .ledger-menu:hover, .ledger-app .ledger-legend:hover { background: var(--color-surface); }
.ledger-app .ledger-swatch { width: 44px; height: 44px; border-radius: var(--radius-pill); display: grid; place-items: center; }
.ledger-app .ledger-swatch[aria-pressed="true"] { border: 2px solid var(--color-text); }
.ledger-app .ledger-toggle { display: flex; align-items: center; width: 46px; height: 28px; background: var(--color-border); border-radius: var(--radius-pill); padding-inline: var(--space-4); }
.ledger-app .ledger-toggle span { display: block; width: 20px; height: 20px; border-radius: var(--radius-pill); background: var(--color-canvas); }
.ledger-app [aria-checked="true"] .ledger-toggle { background: var(--color-primary); justify-content: flex-end; }
.ledger-toast { align-self: center; position: absolute; bottom: calc(88px + env(safe-area-inset-bottom)); pointer-events: none; padding: var(--space-12) var(--space-16); color: var(--color-canvas); background: var(--color-text); border-radius: var(--radius-pill); box-shadow: var(--ledger-shadow); }
@media (max-width: 389px) {
  .ledger-pair:has(input[type="date"]) { grid-template-columns: minmax(0,1fr); }
  .ledger-app .ledger-chart { grid-template-columns: 37% 1fr; gap: var(--space-12); }
  .ledger-title { font-size: calc(var(--text-body-lg) + var(--space-4)); }
  .ledger-app .ledger-green { padding-inline: var(--space-16); }
}
@media (max-width: 350px) {
  .ledger-title { font-size: var(--text-body-lg); }
  .ledger-app .ledger-search { gap: var(--space-4); padding-inline: var(--space-8); }
  .ledger-app .ledger-account .ledger-art { transform: scale(.68); }
  .ledger-app .ledger-period { font-size: var(--text-label-sm); }
  .ledger-app .ledger-muted { font-size: var(--text-label-sm); }
  .ledger-app .ledger-swatch { width: 40px; height: 40px; }
}
`
