import DemoForm from "./DemoForm";

export default function XeroLabsPage() {
  return (
    <>
      <section className="hero">
        <span className="badge">🎁 Free Demo — Limited Slots</span>
        <h1>
          Customer ka reply <span className="hl">24 ghante,</span> bina staff
          ke.
        </h1>
        <p className="sub">
          AI Chatbot + WhatsApp Automation — instant reply, booking aur lead
          capture, din-raat. Aap so rahe ho, AI customer se baat kar raha hai.
        </p>
        <a className="cta" href="#demo">
          Free Demo Book Karo →
        </a>
      </section>

      <section className="feats">
        <div className="feat">
          <div className="ic">⚡</div>
          <h3>Instant Responses</h3>
          <p>
            Customer ka message aate hi seconds me reply — koi lead wait nahi
            karta.
          </p>
        </div>
        <div className="feat">
          <div className="ic">📅</div>
          <h3>Book Appointments</h3>
          <p>AI chat me hi booking le leta hai, date-time confirm karke.</p>
        </div>
        <div className="feat">
          <div className="ic">🎯</div>
          <h3>Capture More Leads</h3>
          <p>Har enquiry save hoti hai — raat ko aaya lead bhi miss nahi hota.</p>
        </div>
        <div className="feat">
          <div className="ic">🤖</div>
          <h3>24/7 AI Support</h3>
          <p>
            Price, service, timing — common sawaalon ke jawab bina staff ke.
          </p>
        </div>
      </section>

      <section className="how">
        <h2>Kaise kaam karta hai?</h2>
        <div className="step">
          <div className="num">1</div>
          <div>
            <strong>Demo book karo</strong> — neeche form bharo, 1 minute
            lagega.
          </div>
        </div>
        <div className="step">
          <div className="num">2</div>
          <div>
            <strong>Hum call/WhatsApp karenge</strong> — aapke business ke
            hisaab se live demo dikhayenge.
          </div>
        </div>
        <div className="step">
          <div className="num">3</div>
          <div>
            <strong>Pasand aaye to start karo</strong> — AI aapke WhatsApp par
            kaam shuru kar dega.
          </div>
        </div>
      </section>

      <section className="book" id="demo">
        <h2 style={{ textAlign: "center" }}>Free Demo Booking</h2>
        <DemoForm />
      </section>

      <footer>XeroLab AI · AI Chatbot + WhatsApp Automation</footer>
    </>
  );
}
