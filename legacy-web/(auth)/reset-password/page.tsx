import { createClient } from '@/lib/supabase/server'
import ResetPasswordForm from './reset-password-form'

export default async function ResetPasswordPage() {
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  return <ResetPasswordForm signedIn={!!user && !error} />
}
