let socialNetworks = [
  {
    id: 1,
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/company/america-virtual-sa/',
    icon: 'https://raw.githubusercontent.com/chevita2k/firmaAV/refs/heads/main/Ico_1.png'
  },
  {
    id: 2,
    name: 'Instagram',
    url: 'https://www.instagram.com/americavirtual',
    icon: 'https://raw.githubusercontent.com/chevita2k/firmaAV/refs/heads/main/Ico_2.png'
  },
  {
    id: 3,
    name: 'X',
    url: 'https://x.com/Aamericavirtual',
    icon: 'https://raw.githubusercontent.com/chevita2k/firmaAV/refs/heads/main/Ico_3.png'
  },
  {
    id: 4,
    name: 'TikTok',
    url: 'https://www.tiktok.com/@america.virtual',
    icon: 'https://raw.githubusercontent.com/chevita2k/firmaAV/refs/heads/main/Ico_4.png'
  }
];

function registerVisit() {
  fetch('https://api.counterapi.dev/v2/americavirtual-firmas/visitas/up')
    .then(res => {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(data => {
      const el = document.getElementById('visit-count');
      if (el && data.count !== undefined) el.innerText = data.count;
    })
    .catch(err => console.error('Error al actualizar contador:', err));
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function togglePhoneField() {
  const isChecked = document.getElementById('check-phone').checked;
  const phoneWrapper = document.getElementById('phone-field-wrapper');
  if (isChecked) {
    phoneWrapper.classList.remove('hidden');
  } else {
    phoneWrapper.classList.add('hidden');
  }
  updateSignature();
}

function toggleSocialManager() {
  const panel = document.getElementById('social-manager-panel');
  const chevron = document.getElementById('social-chevron');
  panel.classList.toggle('hidden');
  chevron.classList.toggle('rotate-180');
}

// Mide el ancho real en píxeles de cada línea en Arial para ajustar la tabla sin que se vaya al 100%
const measureCanvas = document.createElement('canvas');
const measureCtx = measureCanvas.getContext('2d');

function measureTextWidth(text, font) {
  measureCtx.font = font;
  return Math.ceil(measureCtx.measureText(text).width);
}

function calculateRightColumnWidth(nameRaw, roleRaw, addressRaw, webRaw, phoneRaw, isPhoneActive) {
  const widths = [
    measureTextWidth(nameRaw.toUpperCase(), 'bold 13.5px Arial, Helvetica, sans-serif'),
    measureTextWidth(roleRaw.toUpperCase(), 'bold 11px Arial, Helvetica, sans-serif'),
    measureTextWidth(addressRaw, '11.5px Arial, Helvetica, sans-serif'),
    measureTextWidth(webRaw, '500 11.5px Arial, Helvetica, sans-serif')
  ];

  if (isPhoneActive && phoneRaw) {
    widths.push(measureTextWidth('Tel: ' + phoneRaw, '11.5px Arial, Helvetica, sans-serif'));
  }

  // Ancho máximo de texto + 20px de padding izquierdo de la celda + 16px de margen de seguridad por renderizado en clientes de correo
  const neededWidth = Math.max(...widths) + 36;

  // Mínimo 260px para que no quede muy angosta, máximo 680px para que no desborde correos estándar
  return Math.min(Math.max(neededWidth, 260), 680);
}

function buildCleanSignatureHTML() {
  const nameRaw = document.getElementById('in-name').value.trim() || 'NOMBRE Y APELLIDO';
  const roleRaw = document.getElementById('in-role').value.trim() || 'CARGO / PUESTO';
  const addressRaw = document.getElementById('in-address').value.trim();
  const webRaw = document.getElementById('in-web').value.trim();
  const logoRaw = document.getElementById('in-logo').value.trim();

  const isPhoneActive = document.getElementById('check-phone').checked;
  const phoneRaw = document.getElementById('in-phone').value.trim();

  const name = escapeHtml(nameRaw);
  const role = escapeHtml(roleRaw);
  const address = escapeHtml(addressRaw);
  const webText = escapeHtml(webRaw);
  const webHref = escapeHtml(webRaw.startsWith('http') ? webRaw : 'https://' + webRaw);
  const logoUrl = escapeHtml(logoRaw);
  const phoneText = escapeHtml(phoneRaw);
  const phoneHref = escapeHtml('tel:' + phoneRaw.replace(/\s+/g, ''));

  const logoColWidth = 175;
  const rightColWidth = calculateRightColumnWidth(nameRaw, roleRaw, addressRaw, webRaw, phoneRaw, isPhoneActive);
  const totalTableWidth = logoColWidth + rightColWidth;

  const phoneRowHTML = (isPhoneActive && phoneRaw)
    ? `<tr>
        <td style="padding: 0 0 4px 0; color: #64748B; font-size: 11.5px; line-height: 1.35; font-family: Arial, Helvetica, sans-serif;">
          <strong style="color: #64748B;">Tel:</strong> <a href="${phoneHref}" style="color: #64748B; text-decoration: none;"><span style="color: #64748B;">${phoneText}</span></a>
        </td>
      </tr>`
    : '';

  const socialIconsHTML = socialNetworks.map(net => `
    <td style="padding: 0 8px 0 0; vertical-align: middle;">
      <a href="${escapeHtml(net.url || '#')}" target="_blank" style="text-decoration: none; display: inline-block;">
        <img src="${escapeHtml(net.icon)}" width="17" height="17" alt="${escapeHtml(net.name)}" style="display: block; border: 0; width: 17px; height: 17px;" />
      </a>
    </td>
  `).join('');

  return `<table width="${totalTableWidth}" cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; width: ${totalTableWidth}px; min-width: ${totalTableWidth}px; max-width: ${totalTableWidth}px; table-layout: fixed; font-family: Arial, Helvetica, sans-serif; font-size: 12px; line-height: 1.35; color: #64748B; text-align: left;">
  <tr>
    <td width="${logoColWidth}" style="box-sizing: border-box; width: ${logoColWidth}px; min-width: ${logoColWidth}px; max-width: ${logoColWidth}px; vertical-align: middle; text-align: center; padding: 4px 22px 4px 0;">
      <a href="${webHref}" target="_blank" style="text-decoration: none; display: inline-block; background-color: #ffffff; border-radius: 8px; padding: 4px;">
        <img src="${logoUrl}" alt="América Virtual" width="135" style="display: block; border: 0; width: 135px; min-width: 135px; max-width: 135px; height: auto; outline: none;" />
      </a>
    </td>
    <td width="${rightColWidth}" style="box-sizing: border-box; width: ${rightColWidth}px; min-width: ${rightColWidth}px; max-width: ${rightColWidth}px; vertical-align: middle; border-left: 1px solid #CBD5E1; padding: 4px 0 4px 22px; word-wrap: break-word; overflow-wrap: break-word;">
      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; width: 100%;">
        <tr>
          <td style="padding: 0 0 5px 0;">
            <span style="font-size: 13.5px; font-weight: bold; color: #E05353; text-transform: uppercase; letter-spacing: 0.2px; line-height: 1.25; display: block; font-family: Arial, Helvetica, sans-serif;">${name}</span>
            <span style="font-size: 11px; font-weight: bold; color: #64748B; text-transform: uppercase; letter-spacing: 0.2px; line-height: 1.25; display: block; margin-top: 2px; font-family: Arial, Helvetica, sans-serif;">${role}</span>
          </td>
        </tr>
        ${phoneRowHTML}
        <tr>
          <td style="padding: 0 0 7px 0; color: #64748B; font-size: 11.5px; line-height: 1.35; font-family: Arial, Helvetica, sans-serif;">
            <div style="margin-bottom: 2px; color: #64748B;">${address}</div>
            <div><a href="${webHref}" target="_blank" style="color: #000000 !important; text-decoration: none !important; font-weight: 500;"><span style="color: #000000 !important;">${webText}</span></a></div>
          </td>
        </tr>
        <tr>
          <td style="padding: 0;">
            <table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse;">
              <tr>${socialIconsHTML}</tr>
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`;
}

function updateSignature() {
  document.getElementById('signature-render-target').innerHTML = buildCleanSignatureHTML();
  document.getElementById('social-count').innerText = socialNetworks.length;
}

function renderSocialManagerList() {
  const list = document.getElementById('social-items-list');
  list.innerHTML = '';

  socialNetworks.forEach((net) => {
    const item = document.createElement('div');
    item.className = "p-2.5 bg-slate-900 border border-slate-800 rounded-lg space-y-2";
    item.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <input type="text" value="${escapeHtml(net.name)}" oninput="updateSocialNetwork(${net.id}, 'name', this.value)" placeholder="Nombre Red" class="bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs text-white font-medium w-1/3 focus:outline-none focus:border-red-500">
        <button type="button" onclick="removeSocialNetwork(${net.id})" class="text-xs text-red-400 hover:text-red-300 font-medium px-2 py-1 bg-red-500/10 hover:bg-red-500/20 rounded transition">Eliminar</button>
      </div>
      <div class="space-y-1.5">
        <input type="text" value="${escapeHtml(net.url)}" oninput="updateSocialNetwork(${net.id}, 'url', this.value)" placeholder="URL Enlace (https://...)" class="bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs text-slate-300 w-full focus:outline-none focus:border-red-500">
        <input type="text" value="${escapeHtml(net.icon)}" oninput="updateSocialNetwork(${net.id}, 'icon', this.value)" placeholder="URL Icono Imagen (https://...)" class="bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs text-slate-300 w-full focus:outline-none focus:border-red-500">
      </div>
    `;
    list.appendChild(item);
  });
}

function updateSocialNetwork(id, field, value) {
  const net = socialNetworks.find(n => n.id === id);
  if (net) {
    net[field] = value;
    updateSignature();
  }
}

function addSocialNetwork() {
  socialNetworks.push({
    id: Date.now(),
    name: 'Nueva Red',
    url: 'https://',
    icon: 'https://cdn-icons-png.flaticon.com/24/1077/1077041.png'
  });
  renderSocialManagerList();
  updateSignature();
}

function removeSocialNetwork(id) {
  socialNetworks = socialNetworks.filter(n => n.id !== id);
  renderSocialManagerList();
  updateSignature();
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.innerText = message;
  toast.classList.remove('hidden');
  setTimeout(() => {
    toast.classList.add('hidden');
  }, 3500);
}

async function copySignature() {
  const html = buildCleanSignatureHTML();
  const plainText = document.getElementById('signature-render-target').innerText;

  try {
    if (navigator.clipboard && window.ClipboardItem) {
      const htmlBlob = new Blob([html], { type: 'text/html' });
      const textBlob = new Blob([plainText], { type: 'text/plain' });
      await navigator.clipboard.write([
        new ClipboardItem({ 'text/html': htmlBlob, 'text/plain': textBlob })
      ]);
    } else {
      const container = document.getElementById('signature-render-target');
      const range = document.createRange();
      range.selectNodeContents(container);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      document.execCommand('copy');
      selection.removeAllRanges();
    }
    showToast('¡Firma visual copiada limpia! Pegala directamente en Gmail.');
  } catch (err) {
    showToast('No se pudo copiar automáticamente. Probá con "Copiar Código HTML".');
  }
}

async function copyHTMLCode() {
  const htmlContent = buildCleanSignatureHTML();
  try {
    await navigator.clipboard.writeText(htmlContent);
    showToast('¡Código HTML limpio copiado al portapapeles!');
  } catch (err) {
    const tempInput = document.createElement('textarea');
    tempInput.value = htmlContent;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    showToast('¡Código HTML copiado al portapapeles!');
  }
}

window.onload = function () {
  registerVisit();
  renderSocialManagerList();
  updateSignature();
};