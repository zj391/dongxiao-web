const EMAIL_ENABLED = false
const N8N_WEBHOOK_URL = 'https://zj2067002919.app.n8n.cloud/webhook/922a42a5-12ad-4a9f-9e5b-8f6d56db1a46'

export async function POST(request) {
  try {
    const body = await request.json()
    const { firstName, lastName, email, company, country, phone, targetMarket, timeline, budget, requirements, tradeShow, cart } = body

    // cart: [{ id, name, code, quantity, colors, notes }] — 询价车模式
    const isCartMode = Array.isArray(cart) && cart.length > 0

    // 基础校验
    if (!firstName || !lastName || !email || !company) {
      return Response.json({ error: "Missing required fields" }, { status: 400 })
    }
    if (isCartMode && !cart.every(item => item.quantity)) {
      return Response.json({ error: "Each cart item needs a quantity" }, { status: 400 })
    }
    if (!isCartMode && !body.products?.length && !body.quantity) {
      return Response.json({ error: "No products specified" }, { status: 400 })
    }

    const payload = {
      name: `${firstName} ${lastName}`,
      email, company, country, phone, targetMarket, timeline, budget, requirements, tradeShow,
      source: isCartMode ? 'quote_cart' : 'contact_form',
      timestamp: new Date().toISOString(),
    }

    if (isCartMode) {
      payload.cart = cart.map(item => ({
        name: item.name,
        code: item.code,
        quantity: item.quantity,
        colors: item.colors || '',
        notes: item.notes || '',
      }))
    } else {
      payload.products = body.products
      payload.quantity = body.quantity
    }

    // 发送到 n8n
    try {
      await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      console.log('✅ n8n webhook triggered')
    } catch (err) {
      console.log('⚠️ n8n webhook failed:', err.message)
    }

    if (EMAIL_ENABLED) {
      // 邮件功能待接入 Resend
    } else {
      console.log("📧 [DEV MODE] Inquiry received:", {
        from: `${firstName} ${lastName} <${email}>`,
        company,
        cart: isCartMode ? cart : [{ products: body.products, quantity: body.quantity }],
      })
    }

    return Response.json({ success: true })
  } catch (error) {
    console.error("Contact API error:", error)
    return Response.json({ error: "Internal server error" }, { status: 500 })
  }
}