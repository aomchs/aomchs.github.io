// Venmo button on the rent page, next to "Continue to PayPal". Both use the same form.
// PayPal runs Venmo payments. If its script is blocked, or Venmo is not available to this
// visitor, the Venmo section stays hidden and the PayPal button still works.
const form = document.querySelector('#pay-online')
const box = document.querySelector('#venmo')
const message = document.querySelector('#venmo-message')

if (window.paypal?.Buttons) {
  const button = paypal.Buttons({
    fundingSource: paypal.FUNDING.VENMO,
    style: { height: 50 },
    onClick: (data, actions) => {
      message.textContent = ''
      return form.reportValidity() ? actions.resolve() : actions.reject()
    },
    createOrder: (data, actions) => {
      const choice = form.elements.os0.selectedOptions[0]
      const value = choice.dataset.price
      const details = `${choice.value}, event ${form.elements.os1.value}, phone ${form.elements.os2.value}`
      return actions.order.create({
        purchase_units: [{
          description: details.slice(0, 127),
          custom_id: details.slice(0, 127),
          amount: { currency_code: 'USD', value }
        }],
        application_context: { shipping_preference: 'NO_SHIPPING' }
      })
    },
    onApprove: async (data, actions) => {
      await actions.order.capture()
      message.textContent = 'Thank you. We have received your payment.'
    },
    onError: () => {
      message.textContent = 'We could not confirm your Venmo payment. Check your Venmo account before trying again, or call us.'
    }
  })
  if (button.isEligible()) {
    box.hidden = false
    button.render('#venmo-button')
  }
}
