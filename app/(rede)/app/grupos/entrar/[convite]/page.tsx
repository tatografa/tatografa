import { Users } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { SituacaoDoDesafio } from "@/components/rede/situacao-do-desafio";
import { Card, classesDeBotao } from "@/components/ui";
import { exigirUsuario } from "@/lib/auth/session";
import { pareceConvite } from "@/lib/domain/grupo";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { plural, preencher } from "@/lib/i18n/texto";
import { lerConvite } from "@/lib/queries/grupos";

import { EntrarNoGrupo } from "./entrar";

/**
 * Quem abre o link do convite. Sem sessão, o proxy manda ao login e volta para
 * cá. Mostra o desafio antes de entrar — entrar é um toque, não um efeito de
 * abrir o link: link aberto por engano não põe ninguém num grupo.
 */
export default async function ConvitePagina({ params }: PageProps<"/app/grupos/entrar/[convite]">) {
  await exigirUsuario();
  const { t, f } = await textosDaRede();
  const convite = (await params).convite.toLowerCase();
  const grupo = pareceConvite(convite) ? await lerConvite(convite) : null;
  if (grupo?.jaSouMembro) redirect(`/app/grupos/${grupo.id}`);

  return (
    <main className="pt-4">
      <Card className="space-y-4 p-5">
        <span aria-hidden className="flex size-11 items-center justify-center rounded-full bg-brand-soft text-brand">
          <Users size={22} />
        </span>
        {grupo ? (
          <>
            <div>
              <p className="eyebrow text-ink-4">{t.grupos.entrarTitulo}</p>
              <h1 className="mt-1 text-[22px] font-extrabold tracking-[-0.02em] text-ink">{grupo.nome}</h1>
              <SituacaoDoDesafio inicio={grupo.inicio} fim={grupo.fim} t={t} f={f} className="mt-1" />
              <p className="mt-1 text-[13px] text-ink-3">{plural(grupo.membros, t.grupos.membros)}</p>
            </div>
            <p className="text-[14px] leading-relaxed text-ink-2">{preencher(t.grupos.entrarApoio, { dono: grupo.dono })}</p>
            <p className="text-[13px] leading-relaxed text-ink-3">{t.grupos.apoio}</p>
            <EntrarNoGrupo convite={convite} />
          </>
        ) : (
          <>
            <h1 className="text-[20px] font-extrabold tracking-[-0.02em] text-ink">{t.grupos.entrarTitulo}</h1>
            <p className="text-[14px] leading-relaxed text-ink-3">{t.grupos.conviteInvalido}</p>
            <Link href="/app/grupos" className={classesDeBotao({ variant: "secondary", block: true })}>
              {t.grupos.voltar}
            </Link>
          </>
        )}
      </Card>
    </main>
  );
}
