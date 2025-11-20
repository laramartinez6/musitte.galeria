// promociones.js — versión compatible con tu HTML (funciones globales)

/* Formatea número a pesos ARS */
function formatARS(value) {
  if (isNaN(value)) return '$0';
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(value);
}

/* PROMO 1: 2 Cafés y 50% en el segundo */
function calcPromoCafes() {
  const qty = parseInt(document.getElementById('cafesCantidad').value, 10);
  const price = parseFloat(document.getElementById('cafesPrecio').value);

  const out = document.getElementById('resultadoCafes');
  out.innerHTML = '';

  if (!qty || qty <= 0 || !price || price <= 0) {
    out.innerHTML = '<span style="color:#c0392b">Ingresá cantidad y precio válidos.</span>';
    return;
  }

  const subtotal = qty * price;
  const pares = Math.floor(qty / 2);
  const descuento = pares * (price * 0.5); // 50% del segundo por cada par
  const total = subtotal - descuento;

  out.innerHTML = `
    <p>Total sin descuento: <strong>${formatARS(subtotal)}</strong></p>
    <p>Descuento (50% en cada 2do): <strong>${formatARS(descuento)}</strong></p>
    <p>Total a pagar: <strong>${formatARS(total)}</strong></p>
    <p class="small">Se aplican ${pares} pares con 50% en el segundo.</p>
  `;
}

/* PROMO 2: 3x2 en medialunas */
function calcPromoMedialunas() {
  const qty = parseInt(document.getElementById('medialunasCantidad').value, 10);
  const price = parseFloat(document.getElementById('medialunasPrecio').value);

  const out = document.getElementById('resultadoMedialunas');
  out.innerHTML = '';

  if (!qty || qty <= 0 || !price || price <= 0) {
    out.innerHTML = '<span style="color:#c0392b">Ingresá cantidad y precio válidos.</span>';
    return;
  }

  const subtotal = qty * price;
  const trios = Math.floor(qty / 3);
  const descuento = trios * price; // un producto gratis por cada 3
  const total = subtotal - descuento;

  out.innerHTML = `
    <p>Total sin descuento: <strong>${formatARS(subtotal)}</strong></p>
    <p>Descuento (3x2): <strong>${formatARS(descuento)}</strong></p>
    <p>Total a pagar: <strong>${formatARS(total)}</strong></p>
    <p class="small">Se aplican ${trios} promociones 3x2 (un producto gratis por cada 3).</p>
  `;
}

/* PROMO 3: 10% sobre total si supera $30.000 */
function calcPromoTotal() {
  const totalCompra = parseFloat(document.getElementById('totalCompra').value);
  const out = document.getElementById('resultadoTotal');
  out.innerHTML = '';

  if (!totalCompra || totalCompra <= 0) {
    out.innerHTML = '<span style="color:#c0392b">Ingresá un total de compra válido.</span>';
    return;
  }

  const umbral = 30000;
  let descuento = 0;
  let mensajeAdicional = '';

  if (totalCompra > umbral) {
    descuento = Math.round(totalCompra * 0.10); // 10%
    mensajeAdicional = '¡Felicidades! Aplicaste 10% de descuento.';
  } else {
    mensajeAdicional = `No alcanza el umbral de ${formatARS(umbral)} para la promo.`;
  }

  const total = totalCompra - descuento;

  out.innerHTML = `
    <p>Total sin descuento: <strong>${formatARS(totalCompra)}</strong></p>
    <p>Descuento aplicado: <strong>${formatARS(descuento)}</strong></p>
    <p>Total a pagar: <strong>${formatARS(total)}</strong></p>
    <p class="small">${mensajeAdicional}</p>
  `;
}

/* Opcional: prevenir envío por Enter en inputs para que no recargue la página */
document.addEventListener('DOMContentLoaded', () => {
  const formInputs = document.querySelectorAll('.promo-card input[type="number"]');
  formInputs.forEach(i => {
    i.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') e.preventDefault();
    });
  });
});
