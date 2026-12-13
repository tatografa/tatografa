import { redirect } from "next/navigation";

import { Logo } from "@/components/logo";
import { Card } from "@/components/ui";
import { exigirUsuario } from "@/lib/auth/session";
import { langDe } from "@/lib/domain/idioma";
import { sugestaoDeUsuario } from "@/lib/domain/usuario";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { createClient } from "@/lib/supabase/server";

import { FormularioDeBemVindo } from "./formulario";

/**
 * Para quem tem conta e ainda não tem perfil na rede: o cadastro em que o @ já
 * estava ocupado, ou a conta que nasceu antes da rede. Fora do layout de `/app`
 * de propósito — o layout exige perfil, e mandaria de volta para cá.
 */
export default async function BemVindo() {
  const user = await exigirUsuario();
  const supabase = await createClient();
  const { data: perfil } = await supabase.from("perfis").select("id").eq("id", user.id).maybeSingle();
  if (perfil) redirect("/app");

  const { idioma, t } = await textosDaRede();
  const nome = String(user.user_metadata?.name ?? "");
  const usuario = String(user.user_metadata?.usuario ?? "") || sugestaoDeUsuario(nome);

  return (
    <main lang={langDe(idioma)} className="mx-auto flex min-h-dvh max-w-[440px] flex-col justify-center bg-canvas px-5 pt-[calc(32px+env(safe-area-inset-top))] pb-8">
      <div className="mb-6 flex justify-center text-ink">
        <Logo size={28} />
      </div>
      <Card size="lg" className="space-y-4">
        <div>
          <h1 className="text-[21px] font-extrabold tracking-[-0.02em] text-ink">{t.bemVindo.titulo}</h1>
          <p className="mt-1 text-[14px] leading-relaxed text-ink-3">{t.bemVindo.apoio}</p>
        </div>
        <FormularioDeBemVindo textos={t.bemVindo} nome={nome} usuario={usuario} />
      </Card>
    </main>
  );
}
