import AnnotatedPlan from "@/components/AnnotatedPlan";
import EnquireForm from "@/components/EnquireForm";
import Faq from "@/components/Faq";
import Film from "@/components/Film";
import Header from "@/components/Header";
import HeroMedia from "@/components/HeroMedia";
import { Arrow, Eyebrow } from "@/components/Icons";
import Motion from "@/components/Motion";
import Residences from "@/components/Residences";
import { DayNav, PillarsNav, SigNav } from "@/components/SliderNav";

const AMENITIES = ["Morning", "Morning", "Daytime", "Evening", "Weekend"];

const MOMENTS = [
  { time: "6:30", ap: "am", text: "The day begins slowly, with time to sit and wake up." },
  { time: "2:00", ap: "pm", text: "A quiet corner for when the day asks for focus." },
  { time: "7:30", ap: "pm", text: "Evenings that gather people instead of scattering them." },
  { time: "10:00", ap: "pm", text: "[Closing moment of the day, pending approval.]" },
];

const QUESTIONS = [
  { n: "01", when: "Morning", q: "How does your day begin?", img: "/images/sig-1.jpg" },
  { n: "02", when: "Together", q: "Where does the family gather?", img: "/images/sig-3.jpg" },
  { n: "03", when: "Evening", q: "Where do you go to unwind?", img: "/images/sig-2.jpg" },
];

const PRINCIPLES = [
  { title: "Market-Focused Intelligence", text: "We study every market before entering it, building for what's missing." },
  { title: "Experience-Driven Design", text: "Not just for how it looks, but for how people live, work and connect." },
  { title: "Sustainability & Responsibility", text: "We build responsibly for the people inside and the environment around them." },
  { title: "Community & Service", text: "Our commitment to the people here doesn't end at handover. It begins there." },
];

const TRAVEL = ["Work hubs", "Schools", "Hospitals", "Metro and expressway"];

export default function Page() {
  return (
    <>
      <Motion />

      {/* Loader: the ALTURA wordmark is written out letter by letter, then travels to the header */}
      <div className="loader" aria-hidden="true">
        <div className="loader__bg" />
        <div className="loader__logo logo">
          <span className="logo__word">
            {"ALTURA".split("").map((c, i) => (
              <span key={i}>{c}</span>
            ))}
          </span>
          <span className="logo__sub">
            {"BY SKYA · THOUGHTFULLY BUILT".split("").map((c, i) => (
              <span key={i}>{c}</span>
            ))}
          </span>
        </div>
      </div>

      <Header />

      {/* Phones: Call / WhatsApp / Enquire stay docked to the bottom edge */}
      <div className="dock">
        <a href="#enquire">Call</a>
        <a href="#enquire">WhatsApp</a>
        <a href="#enquire" className="dock__main">
          Enquire
          <Arrow />
        </a>
      </div>

      <main id="top">
        {/* ───────── Hero: full-bleed media with a player bar ───────── */}
        <section className="hero">
          <HeroMedia />
          <div className="container hero__content">
            <p className="label label--gold" data-hero>
              A premium residential project<span className="hide-m"> by SKYA</span>
            </p>
            <h1 className="hero__title">
              <span className="mask">
                <span className="mask__in">A higher sense</span>
              </span>
              <span className="mask">
                <span className="mask__in sand">of home.</span>
              </span>
            </h1>
            <p className="hero__meta" data-hero>
              <span>RERA No. [Pending approval]</span>
              <span className="hide-m">Dummy image · Artist’s impression on live site</span>
            </p>
          </div>
        </section>

        {/* ───────── Message 1: picture left, words right ───────── */}
        <section className="msg section--cream" id="thought">
          <div className="container msg__grid">
            <figure className="msg__img" data-clip>
              <img src="/desktop-images/portrait-1.jpg" alt="" loading="lazy" data-parallax />
              <span className="tag">Dummy image</span>
            </figure>
            <div className="msg__copy">
              <p className="label" data-rise>
                01 / The thought
              </p>
              <h2 className="h2" data-lines>
                The Thought Behind Better Living.
              </h2>
              <p className="body" data-rise>
                SKYA ALTURA, a premium residential project by SKYA, shaped around one question: how
                do we want to live?
              </p>
              <p className="body" data-rise>
                At SKYA, every plan starts with that question and with the people who will answer it
                each day. ALTURA is what that thinking looks like once it becomes a home.
              </p>
              <i className="dash" data-line aria-hidden="true" />
              <p className="sign" data-rise>
                SKYA ALTURA
                <small>[ A premium residential project by SKYA ]</small>
              </p>
            </div>
          </div>
        </section>

        {/* ───────── Message 2: words left, picture right, on green ───────── */}
        <section className="msg msg--green" id="about">
          <div className="container msg__grid msg__grid--flip">
            <div className="msg__copy">
              <p className="label" data-rise>
                About SKYA
              </p>
              <h2 className="h2" data-lines>
                Thoughtfully Built.
              </h2>
              <p className="body" data-rise>
                [Founder note, pending approval. Two or three sentences on why SKYA builds the way it
                does.]
              </p>
              <i className="rule" data-line aria-hidden="true" />
              <p className="sign" data-rise>
                [Founder name]
                <small>[ [Title], SKYA ]</small>
              </p>
              <a href="#principles" className="btn btn--glass" data-rise>
                <span>Know SKYA</span>
              </a>
            </div>
            <figure className="msg__img" data-clip>
              <img src="/desktop-images/portrait-2.jpg" alt="" loading="lazy" data-parallax />
              <span className="tag">Dummy image</span>
            </figure>
          </div>
        </section>

        {/* ───────── Pillars: the row of amenities travels sideways while the section holds ───────── */}
        <section className="pillars section--cream" id="amenities">
          <div className="pillars__pin">
            <div className="container pillars__head">
              <div>
                <p className="label" data-rise>
                  05 / Amenities
                </p>
                <h2 className="h2" data-lines>
                  Grouped By How Your Day Uses Them.
                </h2>
              </div>
              <div className="pillars__side">
                <p className="body" data-rise>
                  Every decision at ALTURA begins with an everyday question and ends with a benefit
                  you can verify.
                </p>
                <div data-rise>
                  <PillarsNav />
                </div>
              </div>
            </div>

            <div className="pillars__track">
              {AMENITIES.map((when, i) => (
                <article className="pillar" key={i}>
                  <i className="pillar__line" aria-hidden="true" />
                  <div className="pillar__img">
                    <img src={`/desktop-images/amen-${i + 1}.jpg`} alt="" loading="lazy" />
                    <span className="tag">Dummy image</span>
                  </div>
                  <div className="pillar__foot">
                    <header>
                      <h3>[Verified amenity {i + 1}]</h3>
                      <span className="count">
                        [{i + 1}/{AMENITIES.length}]
                      </span>
                    </header>
                    <p>
                      {when}. [One line on how it is used]
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── Vertical slider: each moment of the day slides up over the last ───────── */}
        <section className="vs" id="day">
          {MOMENTS.map((m, i) => (
            <article className="vs__panel" key={m.time}>
              <img src={`/desktop-images/day-${i + 1}.jpg`} alt="" loading="lazy" />
              <span className="vs__shade" aria-hidden="true" />
              <div className="container vs__content">
                <p className="label label--light">03 / A day at ALTURA</p>
                <h2 className="vs__title" data-lines>
                  {m.time} <small>{m.ap}</small> · Everyday Life At ALTURA.
                </h2>
                <i className="vs__rule" data-line aria-hidden="true" />
                <div className="vs__row">
                  <p className="vs__text" data-rise>
                    {m.text}
                  </p>
                  <div className="vs__nav" data-rise>
                    <span className="count">
                      [ {i + 1} / {MOMENTS.length} ]
                    </span>
                    <DayNav index={i} total={MOMENTS.length} />
                  </div>
                </div>
              </div>
              <span className="tag tag--top">Dummy image</span>
            </article>
          ))}
        </section>

        {/* ───────── Statement: the words brighten as they are read ───────── */}
        <section className="say section--cream">
          <div className="container">
            <p className="label" data-rise>
              The question
            </p>
            <p className="statement" data-words>
              “Before a place becomes a home, it begins with a question. How do we want to live?”
            </p>
          </div>
        </section>

        {/* ───────── Two staggered picture cards ───────── */}
        <section className="cats section--cream">
          <div className="container cats__grid">
            <a href="#design" className="cat" data-clip>
              <img src="/desktop-images/cat-1.jpg" alt="" loading="lazy" data-parallax />
              <span className="cat__shade" aria-hidden="true" />
              <span className="cat__body">
                <b>Design Thinking</b>
                <span className="cat__row">
                  <span>The thought behind the detail, one everyday question at a time.</span>
                  <i>
                    <Arrow />
                  </i>
                </span>
              </span>
            </a>
            <a href="#residences" className="cat cat--up" data-clip>
              <img src="/desktop-images/cat-2.jpg" alt="" loading="lazy" data-parallax />
              <span className="cat__shade" aria-hidden="true" />
              <span className="cat__body">
                <b>Residences</b>
                <span className="cat__row">
                  <span>Homes planned around how you live.</span>
                  <i>
                    <Arrow />
                  </i>
                </span>
              </span>
            </a>
          </div>
        </section>

        {/* ───────── Four columns with drawn dividers ───────── */}
        <section className="impact section--cream" id="principles">
          <div className="container">
            <p className="label" data-rise>
              08 / About SKYA
            </p>
            <h2 className="h2" data-lines>
              A Higher Sense Of Home, Thoughtfully Built.
            </h2>
            <ol className="impact__grid">
              {PRINCIPLES.map((p, i) => (
                <li key={p.title}>
                  <i className="vline" aria-hidden="true" />
                  <span data-rise>0{i + 1}</span>
                  <h3 data-rise>{p.title}</h3>
                  <p data-rise>{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────── Signature: background and floating card step through the three questions ───────── */}
        <section className="sig" id="design" style={{ "--n": QUESTIONS.length } as React.CSSProperties}>
          <div className="sig__pin">
            {QUESTIONS.map((c, i) => (
              <div className="sig__bg" key={c.n}>
                <img src={c.img} alt="" loading="lazy" />
              </div>
            ))}
            <span className="sig__shade" aria-hidden="true" />

            <div className="container sig__inner">
              <div className="sig__copy">
                <p className="label label--light">02 / Design thinking</p>
                <div className="sig__stack">
                  {QUESTIONS.map((c, i) => (
                    <h2 className={`sig__title ${i === 0 ? "is-active" : ""}`} data-step={i} key={c.n}>
                      {c.q}
                    </h2>
                  ))}
                </div>
                <i className="sig__rule" aria-hidden="true" />
                <p className="sig__desc">
                  The decision: [Verified design detail]
                  <br />
                  The benefit: [Verified benefit]
                </p>
                <div className="sig__actions">
                  <a href="#plan" className="btn btn--glass">
                    <span>Explore the details</span>
                  </a>
                  <SigNav total={QUESTIONS.length} />
                </div>
              </div>

              <div className="sig__card">
                <header>
                  <div className="sig__stack">
                    {QUESTIONS.map((c, i) => (
                      <span className={i === 0 ? "is-active" : ""} data-step={i} key={c.n}>
                        {c.n} · {c.when}
                      </span>
                    ))}
                  </div>
                  <span className="count">
                    [<span className="sig__cur">1</span>/{QUESTIONS.length}]
                  </span>
                </header>
                <div className="sig__thumb">
                  {QUESTIONS.map((c, i) => (
                    <img
                      src={c.img}
                      alt=""
                      loading="lazy"
                      className={i === 0 ? "is-active" : ""}
                      data-step={i}
                      key={c.n}
                    />
                  ))}
                </div>
                <p>The Thought Behind The Detail. Every decision begins with an everyday question.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── Annotated plan + Residences ───────── */}
        <section className="section section--paper" id="plan">
          <div className="container">
            <AnnotatedPlan />
          </div>
        </section>

        <section className="section section--cream res" id="residences">
          <div className="container">
            <Eyebrow>04 / Residences</Eyebrow>
            <Residences />
          </div>
        </section>

        {/* ───────── Location ───────── */}
        <section className="section section--paper loc" id="location">
          <div className="container">
            <p className="review-note" data-rise>
              Hidden on the live site until the location is approved
            </p>
            <div className="loc__grid">
              <div className="loc__copy">
                <Eyebrow>06 / Location</Eyebrow>
                <h2 className="h2" data-lines>
                  Close To What Your Week Needs.
                </h2>
                <p className="body" data-rise>
                  [Approved location line]. Travel times are measured and verified before they
                  appear here.
                </p>
                <ul className="travel">
                  {TRAVEL.map((t) => (
                    <li key={t}>
                      <span data-rise>{t}</span>
                      <b data-rise>[Travel time]</b>
                      <i data-line aria-hidden="true" />
                    </li>
                  ))}
                </ul>
                <a href="#enquire" className="btn btn--green" data-rise>
                  <span>Get directions</span>
                </a>
              </div>

              <div className="map" data-clip>
                <svg viewBox="0 0 600 600" data-draw role="img" aria-label="Illustrative location map">
                  <g stroke="#d9cfba" strokeWidth="2">
                    {[72, 168, 264, 360, 456, 552].map((v) => (
                      <path key={`v${v}`} d={`M${v} 0V600`} />
                    ))}
                    {[72, 168, 264, 360, 456, 552].map((v) => (
                      <path key={`h${v}`} d={`M0 ${v}H600`} />
                    ))}
                  </g>
                  <g fill="none" strokeLinecap="round">
                    <path className="draw" d="M0 478C150 440 250 480 330 400C420 310 500 180 600 136" stroke="#b8a888" strokeWidth="13" />
                    <path className="draw" d="M218 0C250 150 300 330 355 600" stroke="#fdfbf5" strokeWidth="7" />
                    <path className="draw" d="M0 216C120 220 230 270 300 312" stroke="#fdfbf5" strokeWidth="7" />
                  </g>
                  <g className="map__pins">
                    <g className="pop" transform="translate(84 120)">
                      <circle r="6" />
                      <text className="lbl" x="12" y="1">[WORK HUB]</text>
                    </g>
                    <g className="pop" transform="translate(480 95)">
                      <circle r="6" />
                      <text className="lbl" x="-12" y="1" textAnchor="end">[SCHOOL]</text>
                    </g>
                    <g className="pop" transform="translate(72 516)">
                      <circle r="6" />
                      <text className="lbl" x="13" y="0">[METRO / ROAD]</text>
                    </g>
                    <g className="pop" transform="translate(492 504)">
                      <circle r="6" />
                      <text className="lbl" x="-12" y="31" textAnchor="end">[HOSPITAL]</text>
                    </g>
                  </g>
                  <g className="map__home pop" transform="translate(300 312)">
                    <circle className="map__halo" r="65" />
                    <circle className="map__pulse" r="17" />
                    <circle r="17" fill="#1e3a2f" />
                    <circle r="6" fill="#c8b28a" />
                  </g>
                </svg>
                <span className="tag">SKYA ALTURA · [Approved address]</span>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── The film ───────── */}
        <section className="section section--deep film" id="film">
          <div className="container">
            <Eyebrow tone="gold">07 / The film</Eyebrow>
            <div className="film__head">
              <h2 className="h2" data-lines>
                Before A Place Becomes A Home.
              </h2>
              <p className="label label--gold" data-rise>
                75 seconds · Captions available
              </p>
            </div>
          </div>
          <Film />
        </section>

        {/* ───────── FAQ ───────── */}
        <section className="section section--cream faq" id="faq">
          <div className="container faq__grid">
            <div className="faq__copy">
              <Eyebrow>09 / Clear answers</Eyebrow>
              <h2 className="h3 green" data-lines>
                Questions Worth Asking Before Choosing Your Next Home.
              </h2>
            </div>
            <Faq />
          </div>
        </section>

        {/* ───────── CTA banner: picture behind, solid box and form in front ───────── */}
        <section className="cta" id="enquire">
          <img className="cta__bg" src="/desktop-images/cta.jpg" alt="" loading="lazy" data-parallax />
          <span className="cta__shade" aria-hidden="true" />
          <div className="container cta__grid">
            <div className="cta__box" data-clip>
              <p className="label label--gold">10 / Enquire</p>
              <h2 className="h2">
                Let’s talk about your <span className="sand">next home.</span>
              </h2>
              <p className="body body--light">
                Share a few details and someone from the SKYA team will call you at a time that suits
                you.
              </p>
              <div className="cta__btns">
                <a href="#enquire" className="btn btn--glass">
                  <span>Call [Phone]</span>
                </a>
                <a href="#enquire" className="btn btn--glass">
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
            <EnquireForm />
          </div>
        </section>
      </main>

      {/* ───────── Footer ───────── */}
      <footer className="footer">
        <div className="container footer__grid">
          <div className="footer__brand" data-rise>
            <a href="#top" className="logo logo--dark">
              <span className="logo__word">ALTURA</span>
              <span className="logo__sub">BY SKYA · THOUGHTFULLY BUILT</span>
            </a>
            <p>
              SKYA ALTURA, a premium residential project by SKYA, shaped around one question: how do
              we want to live?
            </p>
          </div>
          <i className="vline footer__vline" aria-hidden="true" />
          <div className="footer__cols" data-rise-group>
            <div>
              <h4>Visit</h4>
              <p>[Approved address]</p>
              <p>[Approved phone]</p>
            </div>
            <div>
              <h4>Follow</h4>
              <a href="#top">Instagram</a>
              <a href="#top">LinkedIn</a>
              <a href="#top">WhatsApp</a>
            </div>
            <div>
              <h4>RERA</h4>
              <p>[Registration number]</p>
              <p>[Authority website]</p>
            </div>
            <p className="footer__disc">
              [Project disclaimer from Client Servicing.] All images are artist’s impressions or
              conceptual and are shown for illustration only.
            </p>
            <div className="footer__base">
              <p>© 2026 SKYA. All rights reserved.</p>
              <p>
                <a href="#top">Privacy policy</a>
                <a href="#top">Cookie settings</a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
