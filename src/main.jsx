import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import Particles from './Particles'
import { BIZ, wa, SITE, VIDEO_HERO, VIDEO_SERVICE, GALLERY, SERVICES, WHY, STEPS, PRICES, FAQ } from './data'
import './style.css'

const Img = ({ file, alt = '' }) => (
  <img src={'/img/' + file} alt={alt} draggable="false" onError={e => { e.target.onerror = null; e.target.src = SITE + encodeURIComponent(file) }} />
)
const tel = 'tel:' + BIZ.phone.replace(/\s/g, '')
const DOCK = [['top', 'Start'], ['services', 'Services'], ['results', 'Results'], ['price', 'Estimate'], ['about', 'About'], ['book', 'Contact']]
const go = id => document.getElementById(id).scrollIntoView({ behavior: 'smooth' })

// Scroll story: the dust turns into a shoe while the four steps play
function Story() {
  const ref = useRef(), progress = useRef(0)
  const [step, setStep] = useState(0)
  useEffect(() => {
    const scroll = () => {
      const r = ref.current.getBoundingClientRect()
      const p = Math.min(Math.max(-r.top / (r.height - innerHeight), 0), 1)
      progress.current = Math.min(p * 1.15, 1)
      setStep(Math.min(Math.floor(p * 5), 4))
    }
    scroll(); addEventListener('scroll', scroll, { passive: true })
    return () => removeEventListener('scroll', scroll)
  }, [])
  return (
    <div id="top" ref={ref} className="story"><div className="pin">
      <Particles progress={progress} />
      <div className="copy" key={step}>
        {step === 0
          ? <><h1>Premium Shoe Care. Wear Them Like New</h1><p>JiShoe offers shoe cleaning, repair, and restoration with free pickup and delivery at your doorstep in Surat.</p><button onClick={() => go('price')}>Book Service</button> <a className="link" href={wa()}>WhatsApp</a><div className="stats"><span><b>4,200+</b>Pairs Restored</span><span><b>98.4%</b>Stains Removed</span></div><small>Scroll to see how it works</small></>
          : <><b>Step {step} of 4</b><h2>{STEPS[step - 1][0]}</h2><p>{STEPS[step - 1][1]}</p></>}
      </div>
      <div className="meter">{[1, 2, 3, 4].map(i => <i key={i} className={i <= step ? 'on' : ''} />)}</div>
    </div></div>
  )
}

function ServicePanels() {
  const [on, setOn] = useState(0)
  return (<section id="services">
    <h2>Signature Care Collection</h2>
    <p>Hand-finished luxury care for shoes, sneakers, and bags with precision cleaning, expert repair, and restoration. Crafted for people who value premium footwear care.</p>
    <div className="panels">{SERVICES.map(([f, t, d], i) => (
      <article key={t} className={on === i ? 'on' : ''} onMouseEnter={() => setOn(i)}>
        <Img file={f} alt={t} />
        <button className="tab" aria-expanded={on === i} onClick={() => setOn(i)}>{t}</button>
        <div><p>{d}</p><a href={wa(`Hi, I want to book ${t} in Surat.`)}>Book Now</a></div>
      </article>))}</div>
    <video src={VIDEO_SERVICE} autoPlay muted loop playsInline />
  </section>)
}

// Swipeable photo stack
function Deck() {
  const [i, setI] = useState(0), [dx, setDx] = useState(0), [all, setAll] = useState(false)
  const start = useRef(null)
  const n = GALLERY.length, next = d => { setI(v => (v + d + n) % n); setDx(0) }
  const up = () => { if (start.current === null) return; start.current = null; Math.abs(dx) > 90 ? next(dx < 0 ? 1 : -1) : setDx(0) }
  return (<section id="results" className="dark">
    <h2>Before &amp; After Gallery</h2>
    <p>Explore real before-and-after transformations from our restoration studio. Every pair gets a cleaner, sharper, and more premium finish. Drag the photo or use the buttons to browse.</p>
    <div className="deck">{[2, 1, 0].map(o => { const g = GALLERY[(i + o) % n]; return (
      <figure key={g.file} style={{ transform: o ? `translateY(${o * 16}px) scale(${1 - o * 0.05})` : `translateX(${dx}px) rotate(${dx / 40}deg)`, transition: !o && dx ? 'none' : undefined }}
        onPointerDown={o ? undefined : e => { start.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId) }}
        onPointerMove={o ? undefined : e => start.current !== null && setDx(e.clientX - start.current)}
        onPointerUp={o ? undefined : up} onPointerCancel={o ? undefined : up}>
        <Img file={g.file} alt={g.title} /><figcaption>{g.title}</figcaption>
      </figure>) })}</div>
    <div className="row"><button onClick={() => next(-1)}>Previous</button><span>{i + 1} / {n}</span><button onClick={() => next(1)}>Next</button><button onClick={() => setAll(!all)}>{all ? 'Hide photos' : 'View Full Gallery'}</button></div>
    {all && <div className="wall">{GALLERY.map((g, j) => <button key={g.file} onClick={() => { setI(j); go('results') }}><Img file={g.file} alt={g.title} /></button>)}</div>}
  </section>)
}

// Build-your-order estimate with a live receipt and pickup details
function Estimate() {
  const [tab, setTab] = useState(Object.keys(PRICES)[0])
  const [cart, setCart] = useState({})
  const items = Object.entries(cart)
  const amount = p => p.match(/\d+/g).map(Number)
  const low = items.reduce((s, [, p]) => s + amount(p)[0], 0), high = items.reduce((s, [, p]) => s + amount(p).at(-1), 0)
  const total = '₹' + low + (high > low ? ' - ₹' + high : '')
  const toggle = (n, p) => setCart(c => { const x = { ...c }; x[n] ? delete x[n] : (x[n] = p); return x })
  const send = e => {
    e.preventDefault()
    const who = [...new FormData(e.target)].map(([k, v]) => `${k}: ${v}`).join('\n')
    const what = items.map(([n, p]) => `${n} ${p}`).join('\n')
    window.open(wa(`Pickup request (Surat)\n${what}${items.length ? '\nEstimate: ' + total : ''}\n${who}`), '_blank')
  }
  return (<section id="price">
    <h2>Transparent Pricing For Every Pair</h2>
    <p>Tap the services you need. Your receipt adds them up, then send it for a free pickup.</p>
    <div className="row">{Object.keys(PRICES).map(k => <button key={k} aria-pressed={k === tab} onClick={() => setTab(k)}>{k}</button>)}</div>
    <p>{PRICES[tab][0]}</p>
    <div className="order">
      <div className="tiles">{PRICES[tab][1].map(([n, d, p]) => <button key={n} aria-pressed={!!cart[n]} onClick={() => toggle(n, p)}><strong>{n}</strong><span>{d}</span><b>{p}</b></button>)}</div>
      <form className="receipt" onSubmit={send}>
        <h3>Your receipt</h3>
        {items.length ? items.map(([n, p]) => <div key={n}><span>{n}</span><span>{p}</span></div>) : <p>Nothing added yet.</p>}
        <div className="total"><span>Estimate</span><span>{total}</span></div>
        <input name="Name" placeholder="Name" required /><input name="Mobile" type="tel" placeholder="Mobile" required /><input name="Email" type="email" placeholder="Email" /><input name="Address" placeholder="Address" /><textarea name="Message" placeholder="Message" />
        <button>Send on WhatsApp</button>
      </form>
    </div>
  </section>)
}

function About() {
  return (<>
    <section id="about">
      <h2>Premium Shoe Care Built Around Craft, Convenience, and Trust</h2>
      <div className="split">
        <video className="round" src={VIDEO_HERO} autoPlay muted loop playsInline />
        <div><p>JiShoe is a premium shoe care startup dedicated to bringing life back to your favorite sneakers and footwear through expert cleaning, restoration, and protection services.</p>
          <p>We started with one simple idea. People love their shoes, but they often do not have the time, tools, or expertise to maintain them properly. JiShoe was built to solve that problem with professional sneaker cleaning and restoration backed by pickup and delivery. Our mission is to make premium shoe care more accessible while helping customers extend the life, look, and comfort of the pairs they value most.</p>
          <p>Deep cleaning, shoe repair, and protection coating against stains, moisture damage, and daily wear.</p>
          <div className="stats"><span><b>4,200+</b>Pairs Restored</span><span><b>98.4%</b>Stains Removed</span></div></div>
      </div>
      <h3>Premium Care Backed By Real Craftsmanship. </h3>
      <div className="why">{WHY.map(([t, d]) => <article key={t}><h4>{t}</h4><p>{d}</p></article>)}</div>
      <div className="split"><Img file="p-9-Cn5N322B.jpg" alt="Shoe care service" /><div><h3>Premium shoe cleaning, repair, and sneaker restoration</h3><p>Professional shoe cleaning services in Surat for daily wear shoes, premium sneakers, leather pairs, and footwear that needs careful restoration, including deep cleaning, stain reduction, repair support, bag care, and premium finishing.</p><p>{['shoe cleaning', 'premium shoe care', 'sneaker cleaning', 'shoe repair', 'sneaker restoration', 'bag cleaning'].map(s => <em key={s}>{s} Surat</em>)}</p></div></div>
    </section>
    <section className="faq">
      <h2>Questions customers ask before booking</h2>
      {FAQ.map(([t, a]) => <details key={t}><summary>{t}</summary><p>{a}</p></details>)}
      <h3>What Our Customers Say</h3><p>Trusted by customers across India</p><a className="link" href={wa('Hi JiShoe, here is my review:')}>Give Review</a>
    </section>
  </>)
}

function App() {
  const [at, setAt] = useState('top')
  useEffect(() => {
    const scroll = () => setAt([...DOCK].reverse().find(([id]) => document.getElementById(id).getBoundingClientRect().top < innerHeight / 2)?.[0] || 'top')
    addEventListener('scroll', scroll, { passive: true }); return () => removeEventListener('scroll', scroll)
  }, [])
  return (<>
    <header>
      <button className="brand" onClick={() => go('top')}><img src="/logo.png" alt="" />JiShoe</button>
      <nav>{DOCK.map(([id, label]) => <button key={id} aria-current={at === id} onClick={() => go(id)}>{label}</button>)}</nav>
      <button className="primary" onClick={() => go('price')}>Book pickup</button>
    </header>
    <main><Story /><ServicePanels /><Deck /><Estimate /><About /></main>
    <footer id="book" className="dark">
      <h2>Give Your Shoes a New Life</h2>
      <p>Schedule your free pickup today and experience laboratory-grade restoration.</p>
      <button onClick={() => go('price')}>Book Now</button>
      <div className="split"><div>
        <h3>JiShoe</h3><p>Premium shoe cleaning and repair services. We restore your shoes to look brand new again. Free Pickup &amp; Delivery.</p>
        <p>Sole Repair, Heel Repair, Shoe Polishing, Leather Fix, Shoe Cleaning, Shoe Stitching</p>
        <p><a href={tel}>{BIZ.phone}</a><br /><a href={'mailto:' + BIZ.email}>{BIZ.email}</a><br /><a href={wa()}>WhatsApp</a><br />{BIZ.area}<br />{BIZ.hours}</p>
      </div><iframe title="Surat map" src="https://www.google.com/maps?q=Surat+Gujarat&output=embed" loading="lazy" /></div>
      <small>© 2026 JiShoe. All rights reserved.</small>
    </footer>
  </>)
}
createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
