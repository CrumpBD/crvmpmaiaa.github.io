const form = document.querySelector('#quote')
const plans = form.elements.plans
const remove = document.querySelector('#clearPlans')
const error = document.querySelector('#quote-error')
const submit = form.querySelector('[type=submit]')
const sent = document.querySelector('#quote-sent')

function showError(message) {
  error.textContent = message
  error.hidden = !message
}
function checkFile() {
  const file = plans.files[0]
  remove.hidden = !file
  let message = ''
  if (file && !/\.(pdf|jpe?g|png|heic|heif)$/i.test(file.name)) {
    message = 'Choose a PDF, JPG, PNG or HEIC file, or remove it to send without plans.'
  } else if (file && file.size > 7_000_000) {
    message = 'The file is over 7 MB. Choose a smaller file or remove it to send without plans.'
  } else if (file && !file.size) {
    message = 'This file is empty. Choose a different file or remove it.'
  }
  plans.setCustomValidity(message)
  showError(message)
}
plans.addEventListener('change', checkFile)
remove.addEventListener('click', () => {
  plans.value = ''
  checkFile()
  plans.focus()
})
const works = form.elements.description
works.addEventListener('input', () => {
  works.setCustomValidity(works.value.trim() ? '' : 'Tell us a little about the work.')
})
form.addEventListener('submit', async event => {
  event.preventDefault()
  if (submit.disabled) return
  checkFile()
  if (!form.reportValidity()) return
  const data = new FormData(form)
  data.set('form-name', form.getAttribute('name'))
  if (!plans.files.length) data.delete('plans')
  submit.disabled = true
  submit.firstChild.textContent = 'Sending… '
  form.setAttribute('aria-busy', 'true')
  try {
    const response = await fetch(form.action, { method: 'POST', body: data })
    if (!response.ok) throw new Error('Submission failed')
    form.reset()
    form.hidden = true
    sent.hidden = false
    sent.focus({ preventScroll: true })
    sent.scrollIntoView({ block: 'center' })
  } catch {
    showError('We couldn’t confirm your request. Check your connection and try again, or message us on Instagram.')
    error.scrollIntoView({ block: 'nearest' })
  } finally {
    form.removeAttribute('aria-busy')
    submit.disabled = false
    submit.firstChild.textContent = 'Request a quote '
  }
})
