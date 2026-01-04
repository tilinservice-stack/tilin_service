import { useState } from "react";
import { motion } from "framer-motion";

export default function ZapacleanWeb() {
  const [selection, setSelection] = useState([]);

  const services = [
    { id: "basic", title: "Limpieza Esencial", desc: "Uso diario, mantenimiento fino", price: 20 },
    { id: "deep", title: "Deep Clean", desc: "Suciedad profunda, telas y suelas", price: 20 },
    { id: "premium", title: "Restauración Premium", desc: "Zapatillas de alto valor", price: 30 },
  ];

  const toggle = (id) => {
    setSelection((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const whatsappLink = `https://wa.me/51991373581?text=${encodeURIComponent(
    `Hola, necesito el siguiente servicio:\n${selection
      .map((id) => {
        const s = services.find((x) => x.id === id);
        return `• ${s.title} - S/${s.price}`;
      })
      .join("\n")}`
  )}`;

  return (
    <div style={{ minHeight: "100vh", background: "#000", color: "#e5e5e5", padding: "3rem", fontFamily: "Inter, sans-serif" }}>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ fontSize: "3rem", fontWeight: 300, marginBottom: "1rem" }}
      >
        Tilín Zapaclean
      </motion.h1>

      <p style={{ maxWidth: 520, color: "#a3a3a3", marginBottom: "2.5rem" }}>
        Limpieza especializada de zapatillas. Tú decides qué necesitas. Nosotros lo ejecutamos.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.5rem", marginBottom: "3rem" }}>
        {services.map((s) => (
          <div
            key={s.id}
            onClick={() => toggle(s.id)}
            style={{
              cursor: "pointer",
              border: selection.includes(s.id) ? "1px solid #eab308" : "1px solid #262626",
              padding: "1.5rem",
              background: "#111",
            }}
          >
            <h2 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>{s.title}</h2>
            <p style={{ fontSize: "0.9rem", color: "#a3a3a3", marginBottom: "0.75rem" }}>{s.desc}</p>
            <strong style={{ color: "#eab308" }}>S/{s.price}</strong>
          </div>
        ))}
      </div>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        style={{
          display: "inline-block",
          background: selection.length === 0 ? "#444" : "#eab308",
          color: "#000",
          padding: "0.75rem 1.5rem",
          textDecoration: "none",
          pointerEvents: selection.length === 0 ? "none" : "auto",
          marginBottom: "1rem",
        }}
      >
        Continuar por WhatsApp
      </a>

      <p style={{ fontSize: "0.85rem", color: "#737373", marginTop: "1rem" }}>
        Sin formularios. Sin presión. Solo eliges y nos escribes.
      </p>
    </div>
  );
}
