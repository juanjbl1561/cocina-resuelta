// Devuelve el país del visitante según Vercel (header x-vercel-ip-country), su moneda e idioma.
const MONEDAS = {
  AR: 'ARS', BO: 'BOB', BR: 'BRL', CL: 'CLP', CO: 'COP', CR: 'CRC', DO: 'DOP',
  EC: 'USD', SV: 'USD', PA: 'USD', PR: 'USD', US: 'USD', ES: 'EUR', GT: 'GTQ',
  HN: 'HNL', MX: 'MXN', NI: 'NIO', PE: 'PEN', PY: 'PYG', UY: 'UYU', VE: 'VES'
};

module.exports = function country(request, response) {
  const code = request.headers['x-vercel-ip-country'];
  const pais = typeof code === 'string' && /^[A-Z]{2}$/.test(code) ? code : null;
  response.setHeader('Cache-Control', 'private, no-store');
  response.status(200).json({
    country: pais,
    currency: pais ? MONEDAS[pais] || null : null,
    locale: pais ? (pais === 'BR' ? 'pt-BR' : 'es-' + pais) : 'es'
  });
};
