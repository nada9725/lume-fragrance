import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ShoppingBag, X, ArrowRight, ArrowLeft, Plus, Minus, Sparkles, Menu } from 'lucide-react'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

const perfumes = [
  {
    id: 'ambre',
    name: 'AMBRE No. 01',
    image: '/images/ambre.png',
    title: 'The warmth of memory.',
    arTitle: 'دفء الذاكرة.',
    notes: ['Amber', 'Vanilla', 'Sandalwood'],
    arNotes: ['العنبر', 'الفانيليا', 'خشب الصندل'],
    color: '#a17b50',
    background: '#e9dfcf',
    price: 450,
    description: 'A golden composition of warmth, intimacy and timeless elegance.',
    arDescription: 'تركيبة ذهبية تجمع بين الدفء والأناقة الخالدة.'
  },
  {
    id: 'rose',
    name: 'ROSE No. 02',
    image: '/images/rose.png',
    title: 'Softness with a soul.',
    arTitle: 'رقة تنبض بالروح.',
    notes: ['Rose', 'Jasmine', 'Musk'],
    arNotes: ['الورد', 'الياسمين', 'المسك'],
    color: '#a87878',
    background: '#eadbd9',
    price: 420,
    description: 'An intimate floral expression of delicate strength and modern romance.',
    arDescription: 'تعبير زهري يجمع بين الرقة والقوة والرومانسية المعاصرة.'
  },
  {
    id: 'noir',
    name: 'NOIR No. 03',
    image: '/images/noir.png',
    title: 'Beyond the visible.',
    arTitle: 'أبعد مما تراه العين.',
    notes: ['Oud', 'Leather', 'Incense'],
    arNotes: ['العود', 'الجلد', 'البخور'],
    color: '#51463c',
    background: '#d5cfc7',
    price: 520,
    description: 'A mysterious encounter between darkness, depth and quiet confidence.',
    arDescription: 'لقاء غامض بين العمق والغموض والثقة الهادئة.'
  }
]

const questions = [
  {
    en: 'Which atmosphere speaks to you?',
    ar: 'أي الأجواء تعبر عنك؟',
    options: ['Warm sunset', 'Blooming garden', 'Midnight city'],
    arOptions: ['غروب دافئ', 'حديقة مزهرة', 'مدينة عند منتصف الليل']
  },
  {
    en: 'What kind of fragrance do you prefer?',
    ar: 'أي نوع من العطور تفضل؟',
    options: ['Warm and sweet', 'Soft and floral', 'Deep and woody'],
    arOptions: ['دافئ وحلو', 'ناعم وزهري', 'عميق وخشبي']
  },
  {
    en: 'How do you want to be remembered?',
    ar: 'كيف تريد أن يتذكرك الآخرون؟',
    options: ['Elegant', 'Romantic', 'Mysterious'],
    arOptions: ['أنيق', 'رومانسي', 'غامض']
  }
]

type CartItem = {
  id: string
  size: number
  quantity: number
}

function App() {
  const [active, setActive] = useState(0)
  const [isAr, setIsAr] = useState(false)
  const [bagOpen, setBagOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [size, setSize] = useState(50)
  const [detail, setDetail] = useState<number | null>(null)
  const [answers, setAnswers] = useState<number[]>([])
  const [notice, setNotice] = useState('')
  const [checkout, setCheckout] = useState(false)

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('lume-cart') || '[]')
    } catch {
      return []
    }
  })

  const root = useRef<HTMLElement>(null)
  const story = useRef<HTMLElement>(null)
  const perfume = perfumes[active]

  const t = (en: string, ar: string) => isAr ? ar : en

  const priceFor = (price: number, volume: number) =>
    volume === 100 ? price + 180 : price

  const count = cart.reduce((sum, item) => sum + item.quantity, 0)

  const total = cart.reduce((sum, item) => {
    const product = perfumes.find(p => p.id === item.id)
    return sum + (product ? priceFor(product.price, item.size) * item.quantity : 0)
  }, 0)

  useEffect(() => {
    localStorage.setItem('lume-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 2500)
    return () => clearTimeout(timer)
  }, [notice])

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const ctx = gsap.context(() => {
          gsap.from('.hero-copy > *', {
            opacity: 0,
            y: 35,
            stagger: 0.12,
            duration: 1,
            ease: 'power3.out'
          })

          gsap.fromTo('.hero-media', {
            clipPath: 'inset(12% 8% 12% 8%)'
          }, {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.5,
            ease: 'power3.out'
          })

          gsap.utils.toArray<HTMLElement>('.reveal').forEach(element => {
            gsap.from(element, {
              y: 70,
              opacity: 0,
              duration: 1,
              scrollTrigger: {
                trigger: element,
                start: 'top 88%',
                once: true
              }
            })
          })
        }, root)

        return () => ctx.revert()
      }
    )

    return () => mm.revert()
  }, [])

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()

    mm.add(
      '(min-width: 900px) and (prefers-reduced-motion: no-preference)',
      () => {
        const ctx = gsap.context(() => {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: story.current,
              start: 'top top',
              end: '+=1600',
              pin: true,
              scrub: 1
            }
          })

          timeline
            .to('.story-image', {
              scale: 1.18,
              rotation: -3,
              duration: 1
            })
            .to('.note-one', {
              opacity: 1,
              y: 0,
              duration: 0.5
            }, 0.2)
            .to('.note-two', {
              opacity: 1,
              y: 0,
              duration: 0.5
            }, 0.8)
            .to('.note-three', {
              opacity: 1,
              y: 0,
              duration: 0.5
            }, 1.4)
            .to('.story-image', {
              scale: 1.35,
              rotation: 3,
              duration: 1
            }, 1.2)
        }, story)

        return () => ctx.revert()
      }
    )

    return () => mm.revert()
  }, [active])

  function addToCart(id: string, volume: number) {
    setCart(previous => {
      const existing = previous.find(
        item => item.id === id && item.size === volume
      )

      if (existing) {
        return previous.map(item =>
          item.id === id && item.size === volume
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...previous, { id, size: volume, quantity: 1 }]
    })

    setCheckout(false)
    setNotice(t('Added to your bag', 'تمت الإضافة إلى حقيبتك'))
  }

  function updateQuantity(id: string, volume: number, change: number) {
    setCart(previous =>
      previous.map(item =>
        item.id === id && item.size === volume
          ? { ...item, quantity: item.quantity + change }
          : item
      ).filter(item => item.quantity > 0)
    )

    setCheckout(false)
  }

  function changePerfume(direction: number) {
    setActive(previous =>
      (previous + direction + perfumes.length) % perfumes.length
    )
  }

  const scores = [0, 0, 0]
  answers.forEach(answer => scores[answer]++)
  const result = scores.indexOf(Math.max(...scores))

  return (
    <main
      ref={root}
      className="lume"
      dir={isAr ? 'rtl' : 'ltr'}
      style={{ backgroundColor: perfume.background }}
    >
      <header className="navbar">
        <a className="logo" href="#">LUMÉ</a>

        <nav className={menuOpen ? 'navigation open' : 'navigation'}>
          <a onClick={() => setMenuOpen(false)} href="#collection">
            {t('Collection', 'المجموعة')}
          </a>
          <a onClick={() => setMenuOpen(false)} href="#experience">
            {t('Experience', 'التجربة')}
          </a>
          <a onClick={() => setMenuOpen(false)} href="#finder">
            {t('Find your scent', 'اكتشف عطرك')}
          </a>
        </nav>

        <div className="nav-actions">
          <button onClick={() => setIsAr(!isAr)}>
            {isAr ? 'EN' : 'AR'}
          </button>

          <button onClick={() => setBagOpen(true)}>
            <ShoppingBag size={19} /> {count}
          </button>

          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>
            <Menu size={22} />
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            {t('THE ART OF FINE FRAGRANCE', 'فن العطور الفاخرة')}
          </span>

          <h1>
            {t('Invisible.', 'لا يُرى.')}
            <br />
            <em>{t('Unforgettable.', 'ولا يُنسى.')}</em>
          </h1>

          <p>{t(perfume.description, perfume.arDescription)}</p>

          <div className="scent-tabs">
            {perfumes.map((item, index) => (
              <button
                key={item.id}
                className={active === index ? 'selected' : ''}
                onClick={() => setActive(index)}
                aria-pressed={active === index}
              >
                {item.id.toUpperCase()}
              </button>
            ))}
          </div>

          <a className="primary-button" href="#collection">
            {t('Discover the collection', 'اكتشف المجموعة')}
            <ArrowRight size={17} />
          </a>

          <div className="hero-index">
            0{active + 1} / 03
          </div>
        </div>

        <div
          className="hero-media"
          onMouseMove={event => {
            const rect = event.currentTarget.getBoundingClientRect()
            const x = (event.clientX - rect.left) / rect.width - 0.5
            const y = (event.clientY - rect.top) / rect.height - 0.5

            event.currentTarget.style.setProperty('--mx', `${x * 22}px`)
            event.currentTarget.style.setProperty('--my', `${y * 22}px`)
          }}
          onMouseLeave={event => {
            event.currentTarget.style.setProperty('--mx', '0px')
            event.currentTarget.style.setProperty('--my', '0px')
          }}
        >
          <div className="image-motion">
            <img
              key={perfume.id}
              className="hero-image"
              src={perfume.image}
              alt={perfume.name}
            />
          </div>

          <div className="image-caption">
            <span>{perfume.name}</span>
            <span>EAU DE PARFUM</span>
          </div>

          <div className="slider-controls">
            <button aria-label="Previous perfume" onClick={() => changePerfume(-1)}>
              <ArrowLeft />
            </button>
            <button aria-label="Next perfume" onClick={() => changePerfume(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </section>

      <div className="brand-strip">
        <span>CRAFTED WITH INTENTION</span>
        <Sparkles size={18} />
        <span>DESIGNED TO BE REMEMBERED</span>
        <Sparkles size={18} />
        <span>THE ESSENCE OF YOU</span>
      </div>

      <section id="experience" className="experience" ref={story}>
        <div className="experience-heading">
          <span className="eyebrow">
            {t('THE OLFACTORY EXPERIENCE', 'تجربة اكتشاف العطر')}
          </span>
          <h2>{t(perfume.title, perfume.arTitle)}</h2>
          <p>{t('Scroll to discover the composition.', 'مرر لاكتشاف مكونات العطر.')}</p>
        </div>

        <div className="story-stage">
          <img className="story-image" src={perfume.image} alt={perfume.name} />

          {(isAr ? perfume.arNotes : perfume.notes).map((note, index) => (
            <div
              key={note}
              className={`note-card ${['note-one', 'note-two', 'note-three'][index]}`}
            >
              <small>0{index + 1}</small>
              <h3>{note}</h3>
              <span>
                {isAr
                  ? ['الافتتاحية', 'قلب العطر', 'القاعدة'][index]
                  : ['TOP NOTE', 'HEART NOTE', 'BASE NOTE'][index]}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section id="collection" className="collection">
        <div className="section-heading reveal">
          <span className="eyebrow">
            {t('THE SIGNATURE COLLECTION', 'المجموعة المميزة')}
          </span>
          <h2>{t('Three scents. Three worlds.', 'ثلاثة عطور. ثلاثة عوالم.')}</h2>
        </div>

        <div className="product-grid">
          {perfumes.map((item, index) => (
            <article className="product reveal" key={item.id}>
              <div className="product-image">
                <img src={item.image} alt={item.name} loading="lazy" />
                <button onClick={() => {
                  setDetail(index)
                  setSize(50)
                }}>
                  {t('Explore fragrance', 'استكشف العطر')}
                </button>
              </div>

              <div className="product-info">
                <h3>{item.name}</h3>
                <p>{(isAr ? item.arNotes : item.notes).join(' · ')}</p>
                <div className="product-bottom">
                  <span>{item.price} SAR</span>
                  <button onClick={() => addToCart(item.id, 50)}>
                    <Plus size={17} />
                    {t('Add to bag', 'أضف للحقيبة')}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="finder" className="finder">
        <div className="finder-intro reveal">
          <Sparkles size={28} />
          <span className="eyebrow">THE SCENT FINDER</span>
          <h2>{t('What does your soul smell like?', 'ما العطر الذي يشبه روحك؟')}</h2>
          <p>{t('Three questions. One signature scent.', 'ثلاثة أسئلة. عطر واحد يشبهك.')}</p>
        </div>

        <div className="quiz">
          {answers.length < questions.length ? (
            <>
              <span className="quiz-progress">
                0{answers.length + 1} / 03
              </span>

              <div className="progress-track">
                <div style={{ width: `${answers.length / 3 * 100}%` }} />
              </div>

              <h3>
                {isAr
                  ? questions[answers.length].ar
                  : questions[answers.length].en}
              </h3>

              {(isAr
                ? questions[answers.length].arOptions
                : questions[answers.length].options
              ).map((option, index) => (
                <button
                  className="quiz-option"
                  key={option}
                  onClick={() => setAnswers(previous => [...previous, index])}
                >
                  {option}
                  <ArrowRight size={17} />
                </button>
              ))}

              {answers.length > 0 && (
                <button className="text-button" onClick={() => setAnswers(previous => previous.slice(0, -1))}>
                  {t('Previous question', 'السؤال السابق')}
                </button>
              )}
            </>
          ) : (
            <div className="quiz-result">
              <img src={perfumes[result].image} alt={perfumes[result].name} />
              <span className="eyebrow">
                {t('YOUR SIGNATURE SCENT', 'عطرك المميز')}
              </span>
              <h3>{perfumes[result].name}</h3>
              <p>{t(perfumes[result].description, perfumes[result].arDescription)}</p>
              <button className="primary-button" onClick={() => addToCart(perfumes[result].id, 50)}>
                {t('Add to bag', 'أضف للحقيبة')}
              </button>
              <button className="text-button" onClick={() => setAnswers([])}>
                {t('Retake the quiz', 'إعادة الاختبار')}
              </button>
            </div>
          )}
        </div>
      </section>
	  

      <footer>
        <div className="footer-logo">LUMÉ</div>
        <p>{t('Invisible. Unforgettable.', 'لا يُرى. ولا يُنسى.')}</p>
        <small>
          {t(
            'Independent fragrance concept — Interactive portfolio project. No real purchases.',
            'مشروع شخصي تجريبي لمتجر عطور تفاعلي. لا توجد عمليات شراء حقيقية.'
          )}
        </small>
		<div className="designer-credit">
  DESIGNED & DEVELOPED BY <strong>NADA</strong>
</div>
      </footer>

      {detail !== null && (
        <div className="overlay" onClick={() => setDetail(null)}>
          <div className="detail-modal" role="dialog" aria-modal="true" aria-label="Fragrance details" onClick={event => event.stopPropagation()}>
            <button className="close-button" onClick={() => setDetail(null)}>
              <X />
            </button>

            <img src={perfumes[detail].image} alt={perfumes[detail].name} />

            <div className="detail-copy">
              <span className="eyebrow">EAU DE PARFUM</span>
              <h2>{perfumes[detail].name}</h2>
              <p>{t(perfumes[detail].description, perfumes[detail].arDescription)}</p>
              <p>{(isAr ? perfumes[detail].arNotes : perfumes[detail].notes).join(' · ')}</p>

              <div className="size-options">
                {[50, 100].map(volume => (
                  <button
                    key={volume}
                    className={size === volume ? 'selected' : ''}
                    onClick={() => setSize(volume)}
                  >
                    {volume} ml
                  </button>
                ))}
              </div>

              <h3>{priceFor(perfumes[detail].price, size)} SAR</h3>

              <button className="primary-button" onClick={() => {
                addToCart(perfumes[detail].id, size)
                setDetail(null)
                setBagOpen(true)
              }}>
                {t('Add to bag', 'أضف للحقيبة')}
              </button>
            </div>
          </div>
        </div>
      )}

      {bagOpen && (
        <div className="overlay" onClick={() => setBagOpen(false)}>
          <aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping bag" onClick={event => event.stopPropagation()}>
            <div className="cart-header">
              <h2>{t('Your bag', 'حقيبتك')} ({count})</h2>
              <button onClick={() => setBagOpen(false)}><X /></button>
            </div>

            <div className="cart-items">
              {cart.length === 0 && (
                <p>{t('Your bag is empty.', 'حقيبتك فارغة.')}</p>
              )}

              {cart.map(item => {
                const product = perfumes.find(p => p.id === item.id)
                if (!product) return null

                return (
                  <div className="cart-item" key={`${item.id}-${item.size}`}>
                    <img src={product.image} alt={product.name} />

                    <div>
                      <h4>{product.name}</h4>
                      <p>{item.size} ml</p>
                      <p>{priceFor(product.price, item.size) * item.quantity} SAR</p>

                      <div className="quantity">
                        <button onClick={() => updateQuantity(item.id, item.size, -1)}>
                          <Minus size={15} />
                        </button>
                        {item.quantity}
                        <button onClick={() => updateQuantity(item.id, item.size, 1)}>
                          <Plus size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="cart-total">
              <h3>{t('Total', 'الإجمالي')}: {total} SAR</h3>

              <button
                className="primary-button"
                disabled={!cart.length}
                onClick={() => setCheckout(true)}
              >
                {t('Demo checkout', 'إتمام الطلب التجريبي')}
              </button>

              {checkout && (
                <p>{t('Demo completed. No payment was collected.', 'اكتملت التجربة دون تحصيل أي مبلغ.')}</p>
              )}
            </div>
          </aside>
        </div>
      )}

      {notice && <div className="toast" role="status">{notice}</div>}
    </main>
  )
}

export default App