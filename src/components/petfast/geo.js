export function normalize(text) {
  return String(text || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function distanceKm(a, b) {
  if (!a || !b) return null;
  const R = 6371;
  const toRad = (v) => (v * Math.PI) / 180;
  const dLat = toRad(b[0] - a[0]);
  const dLng = toRad(b[1] - a[1]);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function coordsOf(d) {
  const lat = Number(d.latitud);
  const lng = Number(d.longitud);
  return Number.isFinite(lat) && Number.isFinite(lng) && lat !== 0 ? [lat, lng] : null;
}

export function fullAddress(d) {
  return [d.direccion, d.colonia, d.ciudad, d.estado, d.codigo_postal]
    .filter((v) => v && String(v).trim())
    .join(", ");
}

export function telHref(telefono) {
  const digits = String(telefono || "").replace(/\D/g, "");
  if (!digits) return null;
  const national = digits.length === 12 && digits.startsWith("52") ? digits.slice(2) : digits;
  return `tel:+52${national}`;
}

export function waHref(d) {
  if (d.whatsapp_url) return d.whatsapp_url;
  const digits = String(d.whatsapp || "").replace(/\D/g, "");
  if (!digits) return null;
  const full = digits.length === 12 && digits.startsWith("52") ? digits : `52${digits}`;
  return `https://wa.me/${full}`;
}

export function directionsHref(d) {
  const coords = coordsOf(d);
  if (coords) {
    return `https://www.google.com/maps/dir/?api=1&destination=${coords[0]},${coords[1]}`;
  }
  return d.google_maps_url || null;
}