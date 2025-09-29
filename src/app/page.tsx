"use client";
import Navbar from "../components/Navbar";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 24 }}>
        {/* HERO */}
        <section
          className="panel"
          style={{
            gridColumn: "1 / -1",
            padding: 0,
            overflow: "hidden",
            borderRadius: 16,
            position: "relative",
            minHeight: 980,
            display: "grid",
            placeItems: "center",
            background: "linear-gradient(180deg, rgba(8,11,17,.7), rgba(8,11,17,.9))",
          }}
        >
          {/* Фонова картинка тераріума */}
          <img
            src="/hero-background.JPG.jpg"
            alt="Terrarium"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.35,
              filter: "contrast(1.05) saturate(1.05)",
            }}
          />

          {/* Контент */}
          <div
            style={{
              position: "relative",
              zIndex: 2,
              maxWidth: 920,
              textAlign: "center",
              padding: "48px 24px",
            }}
          >
            <h1
              style={{
                margin: 0,
                fontSize: 48,
                lineHeight: 1.1,
                letterSpacing: 0.2,
              }}
            >
              Smart Terrariums & Controllers
            </h1>
            <p style={{ color: "var(--txt-2)", marginTop: 12, fontSize: 18 }}>
              Точний контроль температури, вологості та світла. Модульна система. Мобільний застосунок.
            </p>

            {/* Кнопки по центру */}
            <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 20 }}>
              <a className="btn" href="/products">Shop now</a>
              <a className="btn-ghost" href="/login">Sign in</a>
            </div>
          </div>
        </section>

        {/* Виділені переваги (мінімально) */}
        <section
          className="products-grid"
          style={{ marginTop: 24, rowGap: 16, gridTemplateColumns: "repeat(3, 1fr)" }}
        >
          {[
            { t: "Modular design", s: "Розбірні панелі й швидке складання" },
            { t: "App Control", s: "Керуйте з телефону у реальному часі" },
            { t: "Quiet airflow", s: "Тихі вентилятори та стабільний мікроклімат" },
          ].map((b, i) => (
            <div key={i} className="panel" style={{ padding: 16 }}>
              <h3 style={{ marginTop: 0 }}>{b.t}</h3>
              <p style={{ color: "var(--txt-2)", marginTop: 6 }}>{b.s}</p>
            </div>
          ))}
        </section>
      </main>
    </>
  );
}
