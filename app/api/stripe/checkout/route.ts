export function POST() {
  return Response.json({ error: 'Web subscriptions are closed. Open MealEase on iPhone to review available plans.' },
    {status:410, headers:{'Cache-Control':'no-store'}})
}
