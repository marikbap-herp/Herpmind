export default function Hero() {
  return (
    <section className="hero">
      <img className="hero-bg" src="/hero-background.jpg" alt="HerpMind Terrarium" />
      <div>
        <h1>Smart Terrarium. Pure Design.</h1>
        <p>Flat-pack build • App control • Premium materials</p>
        <div className="cta">
          <a className="btn" href="/products">Shop now</a>
          <a className="btn-ghost" href="/products">View products</a>
        </div>
      </div>
    </section>
  );
}
