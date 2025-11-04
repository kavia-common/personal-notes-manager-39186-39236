import { component$ } from "@builder.io/qwik";

/**
 * Application header showing the title and branded accents.
 */
// PUBLIC_INTERFACE
export const Header = component$(() => {
  return (
    <header
      class="header-gradient"
      style={{
        borderBottom: "1px solid #e5e7eb",
        position: "sticky",
        top: "0",
        zIndex: "10",
      }}
      aria-label="Application Header"
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          padding: "0.85rem 1rem",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            width: "34px",
            height: "34px",
            borderRadius: "10px",
            background:
              "conic-gradient(from 210deg at 50% 50%, #2563EB, #60a5fa, transparent)",
            boxShadow: "var(--shadow-md)",
            border: "1px solid rgba(37,99,235,.35)",
          }}
        />
        <div>
          <div
            style={{
              fontWeight: 700,
              letterSpacing: "-0.015em",
              fontSize: "1.05rem",
            }}
          >
            Ocean Notes
          </div>
          <div style={{ fontSize: ".75rem", color: "var(--color-muted)" }}>
            Personal notes manager
          </div>
        </div>
      </div>
    </header>
  );
});
