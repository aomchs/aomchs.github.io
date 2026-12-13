// Rental request form: writes the answers into an email for the visitor to send. This site
// has no server, so nothing is sent until they press Send in their own email program.
const form = document.querySelector('#inquiry')
form.addEventListener('submit', event => {
  event.preventDefault()
  const lines = [...form.querySelectorAll('input, select, textarea')]
    .filter(field => field.value.trim())
    .map(field => `${field.name}: ${field.value.trim()}`)
  const subject = `Rental request: ${form.elements['Place'].value}`
  location.href = `${form.getAttribute('action').split('?')[0]}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\r\n'))}`
  form.querySelector('[role="status"]').textContent =
    'Your email program should open with your answers filled in. Press Send there to finish. If nothing opened, please call or email us.'
})
