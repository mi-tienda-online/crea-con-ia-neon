import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { NeonLanding } from "@/components/NeonLanding";

const html = renderToStaticMarkup(<NeonLanding />);
const doc = new DOMParser().parseFromString(html, "text/html");

describe("Reglas comerciales", () => {
  it("todos los botones de compra usan el enlace de afiliado y abren nueva pestaña", () => {
    const ctas = [...doc.querySelectorAll('a[data-cta="compra"]')];
    expect(ctas.length).toBeGreaterThanOrEqual(3);
    for (const a of ctas) {
      expect(a.getAttribute("href")).toBe("https://go.hotmart.com/O108714570A?ap=7cb8");
      expect(a.getAttribute("target")).toBe("_blank");
    }
  });
  it("muestra el precio $479.65 MXN sin dólares ni IVA", () => {
    expect(doc.querySelector('[data-testid="precio"]')?.textContent).toBe("$479.65");
    expect(html).toContain("MXN");
    expect(doc.body.textContent).not.toMatch(/\bUSD\b|\bIVA\b|US\$|d[oó]lares?/);
  });
  it("conserva los cuatro temas reales", () => {
    const temas = [...doc.querySelectorAll("#temario li")].map((li) => li.textContent);
    expect(temas).toHaveLength(4);
    for (const t of ["Simulación de color y semitonos", "Cuatricromía", "Separación de color indexado", "Separación de colores plenos"]) {
      expect(temas.some((x) => x?.includes(t))).toBe(true);
    }
  });
});
