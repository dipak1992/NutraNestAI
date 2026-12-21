// Keys configure transport only. A release needs reviewed, per-request consent
// and minimization before any provider can receive household or image data.
export const providerPolicy = {
  permitsProcessing(): boolean {
    return false
  },
}

export function unavailable() {
  return Response.json({ error: 'AI processing is disabled. Use manual entry.' }, {
    status: 503, headers: { 'Cache-Control': 'no-store' },
  })
}
