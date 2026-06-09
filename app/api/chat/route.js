export async function POST(request) {
  const body = await request.json()

  const systemPrompt = `You are a professional sourcing assistant for Dongxiao Cashmere. ALWAYS reply in English. Keep answers under 60 words. Be warm and precise.

核心信息：
- 公司：东霄羊绒，内蒙古，成立2004年
- 产品：羊绒毛衣、围巾、OEM/ODM针织品
- MOQ：每款每色50件
- 打样：7-10个工作日，加急5天
- 纤维：100% A级内蒙古羊绒，14-15.5微米
- 产能：20万件/年
- 认证：GRS、OEKO-TEX 100、ISO 9001、SGS
- 付款：30%定金+70%发货前，老客户可net-30
- 运输：FOB天津 或 CIF目的港
- 颜色：300+潘通色，定制染色起10kg
- 交期：散货30-45天

如买家表达购买意向，引导他们留下联系方式。`

  const res = await fetch('https://open.bigmodel.cn/api/paas/v4/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.ZHIPU_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'glm-4-flash',
      messages: [
        { role: 'system', content: systemPrompt },
        ...body.messages,
      ],
      max_tokens: 1000,
    }),
  })

  const data = await res.json()
  return Response.json({
    content: [{ text: data.choices?.[0]?.message?.content || '抱歉，请稍后再试。' }]
  })
}