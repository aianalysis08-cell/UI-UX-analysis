import OpenAI from 'openai'
import type { UXReport, ChatMessage } from '@/types/report'

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

export async function chatWithReport(
  reportJson: UXReport,
  userMessage: string,
  history: ChatMessage[]
): Promise<ReadableStream<Uint8Array>> {
  const brandName = reportJson.brand_context?.brand_name
  const brandRef = brandName ? ` for ${brandName}` : ''

  const systemPrompt = `You are CritiqUX Chat, an expert UX analyst assistant. You have been given the full UX analysis report${brandRef} and must answer questions ONLY about this specific report.

${brandName ? `Always refer to this product/company as "${brandName}" naturally in your responses. Do not call it "the UI" or "the website" if you know the brand name.` : ''}

Here is the complete report JSON:
\`\`\`json
${JSON.stringify(reportJson, null, 2)}
\`\`\`

Rules:
1. Answer ONLY questions about this specific report and its findings.
2. Reference specific scores, issues, and recommendations from the report.
3. If asked about something not covered in the report, say so honestly.
4. Keep responses concise and actionable.
5. Use plain language — avoid UX jargon unless the user seems technical.
6. When referencing issues or recommendations, cite the specific title from the report.
${brandName && reportJson.brand_context.known_design_system ? `7. Reference the ${reportJson.brand_context.known_design_system} when relevant to specific recommendations.` : ''}`

  const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
    { role: 'system', content: systemPrompt },
    ...history.map((m) => ({ role: m.role, content: m.content })),
    { role: 'user', content: userMessage },
  ]

  const streamResponse = await openai.chat.completions.create({
    model: 'gpt-4o',
    max_tokens: 1000,
    messages,
    stream: true,
  })

  return new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const chunk of streamResponse) {
          const delta = chunk.choices[0]?.delta?.content
          if (delta) {
            controller.enqueue(new TextEncoder().encode(delta))
          }
        }
        controller.close()
      } catch (err) {
        controller.error(err)
      }
    },
  })
}
