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
import ResponsiveImage from "@/components/ResponsiveImage";

const AMENITIES = [
  { title: "Swimming Pool", text: "Just a morning swim. Feels like the Maldives." },
  { title: "Tennis Court", text: "A Wimbledon kind of weekend, closer to home." },
  { title: "Cycling Pathways", text: "A little Amsterdam in your everyday adventures." },
  { title: "Reading Spaces", text: "An afternoon with a book and a touch of Paris." },
  { title: "Meditation Spaces", text: "A moment of stillness, reminiscent of Rishikesh." },
];

const MOMENTS = [
  { time: "6:30", ap: "am", title: "A Little Stillness", text: "Begin the day before the world rushes in." },
  { time: "2:00", ap: "pm", title: "Somewhere Between the Pages", text: "An afternoon that takes you a world away." },
  { time: "7:30", ap: "pm", title: "An Hour of Your Own", text: "Make time for the things that make you feel good." },
  { time: "10:00", ap: "pm", title: "Together Is the Best Place to Be", text: "End the day with the people who make it special." },
];

const QUESTIONS = [
  {
    n: "01", when: "Morning", q: "What if Every Morning Felt Like a Getaway?", img: "/images/sig-1.jpg",
    decision: "Create spaces that connect daily living with the outdoors.",
    benefit: "A more refreshing start to the day.",
    caption: "Begin the day on your own terms.",
  },
  {
    n: "02", when: "Together", q: "What if Togetherness Needed No Occasion?", img: "/images/sig-3.jpg",
    decision: "Plan shared spaces around everyday family life.",
    benefit: "More opportunities to spend time together.",
    caption: "The moments that matter most often happen at home.",
  },
  {
    n: "03", when: "Evening", q: "What if Unwinding Was Part of Your Everyday?", img: "/images/sig-2.jpg",
    decision: "Integrate spaces for relaxation into the living experience.",
    benefit: "A little retreat from the demands of the day.",
    caption: "The pleasure of getting away without going away.",
  },
];

const PRINCIPLES = [
  { title: "Market-Focused Intelligence", text: "Understanding what people seek today and anticipating what they may need tomorrow." },
  { title: "Experience-Driven Design", text: "Designing spaces around the way people live, unwind, connect and belong." },
  { title: "Sustainability & Responsibility", text: "Approaching development with consideration for people, resources and the environment." },
  { title: "Community & Service", text: "Looking beyond the residence to the relationships and experiences that make a community." },
];

const TRAVEL = ["Work Hubs", "Schools", "Hospitals", "Metro and Expressway"];

export default function Page() {
  return (
    <>
      <Motion />

      {/* Loader: the logo fades in, then travels to the header */}
      <div className="loader" aria-hidden="true">
        <div className="loader__bg" />
        <div className="loader__logo logo">
          <span className="logo__mark" />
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
          <h1 className="sr-only">SKYA ALTURA. The Extraordinary Is Everyday. Exquisite 3 &amp; 4 BHK Residences.</h1>
          <HeroMedia />
        </section>

        {/* ───────── Message 1: picture left, words right ───────── */}
        <section className="msg section--cream" id="thought">
          <div className="container msg__grid">
            <figure className="msg__img" data-clip>
              <ResponsiveImage src="/desktop-images/portrait-1.jpg" alt="" loading="lazy" data-parallax />
              <span className="tag">Artistic Image</span>
            </figure>
            <div className="msg__copy">
              {/* <p className="label" data-rise>
                01 / The thought
              </p> */}
              <h2 className="h2" data-lines>
                The Extraordinary Has an Address
              </h2>
              <p className="body" data-rise>
                SKYA ALTURA is a premium residential project inspired by the experiences we often
                travel beyond our everyday lives to discover.
              </p>
              <p className="body" data-rise>
                From thoughtfully considered residences to spaces for recreation, relaxation and
                togetherness, ALTURA reimagines what an ordinary day at home could look like.
              </p>
              <i className="dash" data-line aria-hidden="true" />
              <p className="sign" data-rise>
                SKYA ALTURA
                <small>A premium residential project by SKYA</small>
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
                Thoughtfully Built
              </h2>
              <p className="body" data-rise>
                At SKYA, we believe better living begins with understanding how people live. Our
                approach brings together considered design, everyday functionality and a long-term
                vision for the communities we create.
              </p>
              <p className="body" data-rise>
                ALTURA is an expression of that philosophy.
              </p>
              <i className="rule" data-line aria-hidden="true" />
              <a href="#principles" className="btn btn--glass" data-rise>
                <span>Know SKYA</span>
              </a>
            </div>
            <figure className="msg__img" data-clip>
              <ResponsiveImage src="/desktop-images/portrait-2.jpg" alt="" loading="lazy" data-parallax />
              <span className="tag">Artistic Image</span>
            </figure>
          </div>
        </section>

        {/* ───────── Pillars: the row of amenities travels sideways while the section holds ───────── */}
        <section className="pillars section--cream" id="amenities">
          <div className="pillars__pin">
            <div className="container pillars__head">
              <div>
                {/* <p className="label" data-rise>
                  02 / Amenities
                </p> */}
                <h2 className="h2" data-lines>
                  The Best Days Aren’t Reserved for Holidays
                </h2>
              </div>
              <div className="pillars__side">
                <p className="body" data-rise>
                  From refreshing morning rituals to unhurried afternoons, discover experiences that
                  make every day worth looking forward to.
                </p>
                <div data-rise>
                  <PillarsNav />
                </div>
              </div>
            </div>

            <div className="pillars__track">
              {AMENITIES.map((a, i) => (
                <article className="pillar" key={i}>
                  <i className="pillar__line" aria-hidden="true" />
                  <div className="pillar__img">
                    <ResponsiveImage src={`/desktop-images/amen-${i + 1}.jpg`} alt="" loading="lazy" />
                    <span className="tag">Artistic Image</span>
                  </div>
                  <div className="pillar__foot">
                    <header>
                      <h3>{a.title}</h3>
                      <span className="count">
                        0{i + 1} / 0{AMENITIES.length}
                      </span>
                    </header>
                    <p>
                      {a.text}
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
              <ResponsiveImage src={`/desktop-images/day-${i + 1}.jpg`} alt="" loading="lazy" />
              <span className="vs__shade" aria-hidden="true" />
              <div className="container vs__content">
                <p className="label label--light">A day at ALTURA</p>
                <h2 className="vs__title" data-lines>
                  <small>{m.time} {m.ap}</small>
                  <span className="vs__dot"> · </span>
                  {m.title}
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
              <span className="tag tag--top">Artistic Image</span>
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
              “What if the experiences we travel the world for were simply part of the life we lived at home?”
            </p>
          </div>
        </section>

        {/* ───────── Two staggered picture cards ───────── */}
        <section className="cats section--cream">
          <div className="container cats__grid">
            <a href="#design" className="cat" data-clip>
              <ResponsiveImage src="/desktop-images/cat-1.jpg" alt="" loading="lazy" data-parallax />
              <span className="cat__shade" aria-hidden="true" />
              <span className="cat__body">
                <b>Design Thinking</b>
                <span className="cat__row">
                  <span>Discover the thinking behind extraordinary everyday experiences.</span>
                  <i>
                    <Arrow />
                  </i>
                </span>
              </span>
            </a>
            <a href="#residences" className="cat cat--up" data-clip>
              <ResponsiveImage src="/desktop-images/cat-2.jpg" alt="" loading="lazy" data-parallax />
              <span className="cat__shade" aria-hidden="true" />
              <span className="cat__body">
                <b>Residences</b>
                <span className="cat__row">
                  <span>Homes considered around your moments, rituals and way of living.</span>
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
            {/* <p className="label" data-rise>
              04 / About SKYA
            </p> */}
            <h2 className="h2" data-lines>
              Extraordinary Living, Thoughtfully Built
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
                <ResponsiveImage src={c.img} alt="" loading="lazy" />
              </div>
            ))}
            <span className="sig__shade" aria-hidden="true" />

            <div className="container sig__inner">
              <div className="sig__copy">
                {/* <p className="label label--light">05 / Design thinking</p> */}
                <div className="sig__stack">
                  {QUESTIONS.map((c, i) => (
                    <h2 className={`sig__title ${i === 0 ? "is-active" : ""}`} data-step={i} key={c.n}>
                      {c.q}
                    </h2>
                  ))}
                </div>
                <i className="sig__rule" aria-hidden="true" />
                <div className="sig__stack">
                  {QUESTIONS.map((c, i) => (
                    <p className={`sig__desc ${i === 0 ? "is-active" : ""}`} data-step={i} key={c.n}>
                      The decision: {c.decision}
                      <br />
                      The benefit: {c.benefit}
                    </p>
                  ))}
                </div>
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
                <div className="sig__stack">
                  {QUESTIONS.map((c, i) => (
                    <p className={i === 0 ? "is-active" : ""} data-step={i} key={c.n}>
                      {c.caption}
                    </p>
                  ))}
                </div>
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
            {/* <Eyebrow>06 / Residences</Eyebrow> */}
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
        
                <h2 className="h2" data-lines>
                  Less Time Getting There, More Time Living
                </h2>
                <p className="body" data-rise>
                  A well-connected address brings more than destinations closer. It gives you more
                  time for the people, places and experiences that matter.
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
            {/* <Eyebrow tone="gold">08 / The film</Eyebrow> */}
            <div className="film__head">
              <h2 className="h2" data-lines>
                A World of Their Own
              </h2>
              <p className="label label--gold" data-rise>
                The SKYA ALTURA Film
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
                Getting to Know Your Next Home
              </h2>
            </div>
            <Faq />
          </div>
        </section>

        {/* ───────── CTA banner: picture behind, solid box and form in front ───────── */}
        <section className="cta" id="enquire">
          <ResponsiveImage className="cta__bg" src="/desktop-images/cta.jpg" alt="" loading="lazy" data-parallax />
          <span className="cta__shade" aria-hidden="true" />
          <div className="container cta__grid">
            <div className="cta__box" data-clip>
              <p className="label label--gold">10 / Enquire</p>
              <h2 className="h2">
                Your Next Destination, <span className="sand">Your Home</span>
              </h2>
              <p className="body body--light">
                Explore the possibilities of living at SKYA ALTURA. Share your details and our team
                will connect with you at a convenient time.
              </p>
              <div className="cta__btns">
                <a href="#enquire" className="btn btn--glass">
                  <span>Call Us</span>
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
            <a href="#top" className="logo logo--dark" aria-label="SKYA ALTURA, back to top">
              <span className="logo__mark" />
            </a>
            <p>
              SKYA ALTURA is a premium residential project by SKYA, envisioned around the
              extraordinary possibilities of everyday living.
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
              Images, illustrations and lifestyle visuals are artistic impressions or conceptual
              representations and are for illustrative purposes only. Refer to approved project
              documents for actual specifications and details.
            </p>
            <div className="footer__base">
              <p>© 2026 SKYA. All rights reserved.</p>
              <p>
                <a href="#top">Privacy Policy</a>
                <a href="#top">Cookie Settings</a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
