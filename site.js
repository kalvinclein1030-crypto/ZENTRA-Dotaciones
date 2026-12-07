const form = document.querySelector('#solicitud');
const line = document.querySelector('#linea');
const whatsappLink = document.querySelector('#abrir-whatsapp');

function updateWhatsAppLink() {
  const data = new FormData(form);
  const selectedLine = data.get('linea');
  const quantity = data.get('cantidad');
  const detail = data.get('detalle').trim();
  const message = ['Hola ZENTRA, quisiera solicitar una cotización.'];

  if (selectedLine) message.push('Línea: ' + selectedLine);
  if (quantity && form.elements.cantidad.validity.valid) {
    message.push('Cantidad aproximada: ' + quantity);
  }
  if (detail) message.push('Detalles: ' + detail);

  const url = new URL('https://wa.me/573053584095');
  url.searchParams.set('text', message.join('\n'));
  whatsappLink.href = url.href;
}

document.querySelectorAll('[data-linea]').forEach((link) => {
  link.addEventListener('click', () => {
    line.value = link.dataset.linea;
    updateWhatsAppLink();
  });
});

form.addEventListener('input', updateWhatsAppLink);
form.addEventListener('change', updateWhatsAppLink);
form.addEventListener('submit', (event) => {
  event.preventDefault();
  updateWhatsAppLink();
  whatsappLink.click();
});
updateWhatsAppLink();
