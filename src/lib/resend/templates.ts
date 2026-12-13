// HTML email templates — inline styles para compatibilidad con clientes de correo

// El logotipo se sirve desde el sitio: un email no puede importar un asset,
// necesita una URL absoluta. Se usa el PNG de 192px porque muchos clientes de
// correo no entienden WebP y ninguno respeta srcset.
//
// Un correo enviado desde un computador de desarrollo apuntaría a "localhost",
// que el lector de correo no puede abrir. En ese caso se usa el sitio publicado.
const SITIO_PUBLICO = 'https://nails-agenda-three.vercel.app'
const appUrl = process.env.NEXT_PUBLIC_APP_URL
const LOGO_URL = `${!appUrl || /localhost|127\.0\.0\.1/.test(appUrl) ? SITIO_PUBLICO : appUrl}/logo-email.png`

const base = (content: string) => `
<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#FFF8F8;font-family:system-ui,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#FFF8F8;padding:40px 16px;">
    <tr><td align="center">
      <table width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;">

        <!-- Header -->
        <tr><td style="background:linear-gradient(135deg,#F5C0C0,#D4BCEC);border-radius:16px 16px 0 0;padding:32px 40px;text-align:center;">
          <img src="${LOGO_URL}" width="72" height="72" alt="Nails Yurany"
               style="display:block;margin:0 auto 12px;width:72px;height:72px;border:0;outline:none;text-decoration:none;" />
          <h1 style="margin:0;font-family:'Playfair Display',Georgia,serif;font-size:18px;font-weight:600;color:#1A2040;letter-spacing:-0.3px;">Nails Yurany</h1>
        </td></tr>

        <!-- Body -->
        <tr><td style="background:#FFFFFF;padding:36px 40px;border-left:1px solid #F9E1E5;border-right:1px solid #F9E1E5;">
          ${content}
        </td></tr>

        <!-- Footer -->
        <tr><td style="background:#FEF5F7;border:1px solid #F9E1E5;border-top:none;border-radius:0 0 16px 16px;padding:20px 40px;text-align:center;">
          <p style="margin:0;font-size:11px;color:#6A728E;">Nails Yurany · Santiago Centro · Metro U. de Chile</p>
          <p style="margin:4px 0 0;font-size:11px;color:#6A728E;">Este es un correo automático, no respondas a este mensaje.</p>
        </td></tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`

const detailRow = (icon: string, label: string, value: string) => `
  <tr>
    <td style="padding:8px 0;vertical-align:top;">
      <span style="font-size:14px;">${icon}</span>
    </td>
    <td style="padding:8px 12px 8px 8px;vertical-align:top;width:110px;">
      <span style="font-size:12px;font-weight:600;color:#6A728E;text-transform:uppercase;letter-spacing:0.5px;">${label}</span>
    </td>
    <td style="padding:8px 0;vertical-align:top;">
      <span style="font-size:14px;color:#1A2040;font-weight:500;">${value}</span>
    </td>
  </tr>`


const manageButton = (url: string) => `
    <table cellpadding="0" cellspacing="0" style="margin:0 auto 20px;">
      <tr><td style="border:1.5px solid #1A2040;border-radius:999px;">
        <a href="${url}" style="display:inline-block;padding:12px 26px;font-size:14px;font-weight:600;color:#1A2040;text-decoration:none;">Cancelar o cambiar mi hora</a>
      </td></tr>
    </table>`

// Acción principal del correo de confirmación: tinta sólida, como todo botón que decide.
const calendarButtons = (googleUrl: string, icsUrl: string) => `
    <table cellpadding="0" cellspacing="0" style="margin:0 auto 12px;">
      <tr><td style="background:#1A2040;border-radius:999px;">
        <a href="${googleUrl}" style="display:inline-block;padding:14px 28px;font-size:14px;font-weight:600;color:#FFFFFF;text-decoration:none;">📅 Agregar a Google Calendar</a>
      </td></tr>
    </table>
    <p style="margin:0 0 28px;font-size:12px;color:#6A728E;text-align:center;">¿Usas iPhone u Outlook? Abre el archivo adjunto o <a href="${icsUrl}" style="color:#1A2040;font-weight:600;">descárgalo aquí</a>.</p>`

export function templateConfirmacion(data: {
  googleCalendarUrl: string
  icsUrl: string
  clientName: string
  serviceName: string
  date: string
  time: string
  price: string
  paymentStatus: string
  manageUrl: string
}) {
  const isPendingTransfer = data.paymentStatus === 'pending_verification'

  const content = `
    <h2 style="margin:0 0 6px;font-family:'Playfair Display',Georgia,serif;font-size:24px;color:#1A2040;">¡Tu cita está reservada! 🎉</h2>
    <p style="margin:0 0 28px;font-size:14px;color:#4A5270;">Hola <strong>${data.clientName}</strong>, recibimos tu reserva con éxito.</p>

    <div style="background:#FFF8F8;border:1px solid #F9E1E5;border-radius:12.8px;padding:20px 24px;margin-bottom:28px;">
      <table width="100%" cellpadding="0" cellspacing="0">
        ${detailRow('✂️', 'Servicio', data.serviceName)}
        ${detailRow('📅', 'Fecha', data.date)}
        ${detailRow('🕐', 'Hora', data.time)}
        ${detailRow('💰', 'Total', data.price)}
      </table>
    </div>

    ${isPendingTransfer ? `
    <div style="background:#FFEEC7;border:1px solid #B38910;border-radius:10px;padding:16px 20px;margin-bottom:28px;">
      <p style="margin:0 0 6px;font-size:12px;font-weight:700;color:#775300;text-transform:uppercase;letter-spacing:0.5px;">Pago pendiente</p>
      <p style="margin:0;font-size:14px;color:#4A5270;">Tu cita se confirmará una vez que verifiquemos tu transferencia. Te avisaremos por email.</p>
    </div>` : ''}

    ${calendarButtons(data.googleCalendarUrl, data.icsUrl)}
    ${manageButton(data.manageUrl)}
    <p style="margin:0;font-size:14px;color:#6A728E;text-align:center;">Si necesitas cancelar o cambiar tu hora, hazlo con al menos 24 horas de anticipación.</p>
  `
  return base(content)
}

export function templateRecordatorio(data: {
  clientName: string
  serviceName: string
  date: string
  time: string
  manageUrl: string
}) {
  const content = `
    <h2 style="margin:0 0 6px;font-family:'Playfair Display',Georgia,serif;font-size:24px;color:#1A2040;">Tu cita es mañana ⏰</h2>
    <p style="margin:0 0 28px;font-size:14px;color:#4A5270;">Hola <strong>${data.clientName}</strong>, te recordamos tu cita de mañana.</p>

    <div style="background:#FFF8F8;border:1px solid #F9E1E5;border-radius:12.8px;padding:20px 24px;margin-bottom:28px;">
      <table width="100%" cellpadding="0" cellspacing="0">
        ${detailRow('✂️', 'Servicio', data.serviceName)}
        ${detailRow('📅', 'Fecha', data.date)}
        ${detailRow('🕐', 'Hora', data.time)}
      </table>
    </div>

    ${manageButton(data.manageUrl)}
    <p style="margin:0;font-size:14px;color:#6A728E;text-align:center;">Si no puedes asistir, avísanos desde el botón de arriba. ¡Te esperamos!</p>
  `
  return base(content)
}

export function templatePagoVerificado(data: {
  clientName: string
  serviceName: string
  date: string
  time: string
  price: string
}) {
  const content = `
    <h2 style="margin:0 0 6px;font-family:'Playfair Display',Georgia,serif;font-size:24px;color:#1A2040;">¡Pago confirmado! ✅</h2>
    <p style="margin:0 0 28px;font-size:14px;color:#4A5270;">Hola <strong>${data.clientName}</strong>, recibimos y verificamos tu pago. Tu cita está confirmada.</p>

    <div style="background:#D9F8DC;border:1px solid #589F62;border-radius:12.8px;padding:20px 24px;margin-bottom:28px;">
      <table width="100%" cellpadding="0" cellspacing="0">
        ${detailRow('✂️', 'Servicio', data.serviceName)}
        ${detailRow('📅', 'Fecha', data.date)}
        ${detailRow('🕐', 'Hora', data.time)}
        ${detailRow('💰', 'Pagado', data.price)}
      </table>
    </div>

    <p style="margin:0;font-size:14px;color:#6A728E;">¡Nos vemos pronto! 💅</p>
  `
  return base(content)
}

const esc = (v: string) =>
  v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Aviso interno para quienes administran el panel. Los datos de la clienta
// vienen del formulario público, por eso se escapan.
export function templateNuevaReservaAdmin(data: {
  clientName: string
  clientContact: string
  serviceName: string
  date: string
  time: string
  price: string
  payment: string
  notes: string | null
  calendarUrl: string
}) {
  const content = `
    <p style="margin:0 0 6px;font-size:12px;font-weight:700;color:#6A728E;text-transform:uppercase;letter-spacing:0.6px;">Nueva reserva</p>
    <h2 style="margin:0 0 24px;font-family:'Playfair Display',Georgia,serif;font-size:24px;color:#1A2040;">${esc(data.clientName)} reservó una cita</h2>

    <div style="background:#FFF8F8;border:1px solid #F9E1E5;border-radius:12.8px;padding:20px 24px;margin-bottom:28px;">
      <table width="100%" cellpadding="0" cellspacing="0">
        ${detailRow('✂️', 'Servicio', esc(data.serviceName))}
        ${detailRow('📅', 'Fecha', data.date)}
        ${detailRow('🕐', 'Hora', data.time)}
        ${detailRow('💰', 'Total', data.price)}
        ${detailRow('💳', 'Pago', data.payment)}
        ${detailRow('📞', 'Contacto', esc(data.clientContact))}
        ${data.notes ? detailRow('📝', 'Notas', esc(data.notes)) : ''}
      </table>
    </div>

    <table cellpadding="0" cellspacing="0" style="margin:0 auto 8px;">
      <tr><td style="background:#1A2040;border-radius:999px;">
        <a href="${data.calendarUrl}" style="display:inline-block;padding:14px 28px;font-size:14px;font-weight:600;color:#FFFFFF;text-decoration:none;">Ver en el calendario</a>
      </td></tr>
    </table>
  `
  return base(content)
}

// Aviso interno: una clienta canceló desde su enlace.
export function templateCancelacionAdmin(data: {
  clientName: string
  serviceName: string
  date: string
  time: string
  calendarUrl: string
}) {
  const content = `
    <p style="margin:0 0 6px;font-size:12px;font-weight:700;color:#903B3E;text-transform:uppercase;letter-spacing:0.6px;">Cita cancelada</p>
    <h2 style="margin:0 0 24px;font-family:'Playfair Display',Georgia,serif;font-size:24px;color:#1A2040;">${esc(data.clientName)} canceló su cita</h2>
    <div style="background:#FFF8F8;border:1px solid #F9E1E5;border-radius:12.8px;padding:20px 24px;margin-bottom:28px;">
      <table width="100%" cellpadding="0" cellspacing="0">
        ${detailRow('✂️', 'Servicio', esc(data.serviceName))}
        ${detailRow('📅', 'Fecha', data.date)}
        ${detailRow('🕐', 'Hora', data.time)}
      </table>
    </div>
    <p style="margin:0 0 20px;font-size:14px;color:#4A5270;">El horario quedó libre y ya se puede volver a reservar.</p>
    <table cellpadding="0" cellspacing="0" style="margin:0 auto 8px;">
      <tr><td style="background:#1A2040;border-radius:999px;">
        <a href="${data.calendarUrl}" style="display:inline-block;padding:14px 28px;font-size:14px;font-weight:600;color:#FFFFFF;text-decoration:none;">Ver en el calendario</a>
      </td></tr>
    </table>
  `
  return base(content)
}
