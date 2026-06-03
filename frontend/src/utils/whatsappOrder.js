export const WHATSAPP_NUMBER = '94772158687'

export function formatCurrency(value) {
  return `Rs. ${Number(value || 0).toLocaleString()}`
}

export function buildWhatsAppOrderMessage(items, total, customerMessage = '') {
  const lines = [
    'Hello Wijayanandana Bakers,',
    'I would like to order:',
    '',
    ...items.map((item) => `- ${item.quantity} ${item.name}`),
    '',
    `Total: ${formatCurrency(total)}`,
  ]

  if (customerMessage.trim()) {
    lines.push('', `Message: ${customerMessage.trim()}`)
  }

  return lines.join('\n')
}

export function getWhatsAppOrderUrl(items, total, customerMessage = '') {
  const message = buildWhatsAppOrderMessage(items, total, customerMessage)
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
