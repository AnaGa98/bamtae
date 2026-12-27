import { redirect } from "next/navigation"
import { resolveLocale, type Locale } from "@/lib/i18n"

export default async function ProductPage({ 
  params 
}: { 
  params: Promise<{ locale: string }> 
}) {
  const { locale: rawLocale } = await params
  const locale = resolveLocale(rawLocale)
  redirect(`/${locale}/novedades`)
}
