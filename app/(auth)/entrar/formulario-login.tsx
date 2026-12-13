"use client";

import Link from "next/link";
import { useActionState } from "react";

import { Button, Input } from "@/components/ui";

import type { TextosDaAutenticacao } from "@/lib/i18n/autenticacao";

import { entrar, type EstadoAuth } from "../actions";

const INICIAL: EstadoAuth = {};

/**
 * O login da rede. Uma porta só desde o pivô (29/11): não há mais papel, e
 * quem entra vai para `/app` — ou para o `?proximo=` que o `proxy.ts` manda
 * quando alguém abre um link do app sem sessão.
 */
export function FormularioLogin({
  proximo,
  aviso,
  textos: t,
}: {
  proximo?: string;
  aviso?: string;
  textos: TextosDaAutenticacao["login"];
}) {
  const [estado, acao, enviando] = useActionState(entrar, INICIAL);
  const textos = t;
  const destino = proximo ?? "/app";

  return (
    <form action={acao} noValidate className="space-y-7">
      <header className="space-y-2">
        <h1 className="text-[25px] font-extrabold tracking-[-0.02em] text-ink">
          {textos.titulo}
        </h1>
        <p className="text-[14px] font-medium text-ink-3">{textos.apoio}</p>
      </header>

      {aviso && (
        <p className="rounded-[9px] bg-warning-bg px-3 py-2.5 text-[12.5px] font-semibold text-warning">
          {aviso}
        </p>
      )}

      <div className="space-y-4">
        {destino && <input type="hidden" name="proximo" value={destino} />}

        <Input
          label={t.email}
          name="email"
          type="email"
          autoComplete="email"
          placeholder={textos.placeholder}
          defaultValue={estado.campos?.email}
          error={estado.errosPorCampo?.email}
          required
        />

        <Input
          label={t.senha}
          name="senha"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          error={estado.errosPorCampo?.senha}
          required
          labelAction={
            <Link
              href="/recuperar"
              className="text-[12.5px] font-semibold text-brand transition hover:text-brand-hover"
            >
              {t.esqueci}
            </Link>
          }
        />

        {estado.erro && (
          <p
            role="alert"
            className="rounded-[9px] bg-danger-bg px-3 py-2.5 text-[12.5px] font-semibold text-danger"
          >
            {estado.erro}
          </p>
        )}

        <Button type="submit" block disabled={enviando}>
          {enviando ? t.entrando : textos.botao}
        </Button>
      </div>

      <p className="text-center text-[13.5px] font-medium text-ink-3">
        {t.semConta}{" "}
        {/* O destino atravessa o cadastro: quem abriu um convite de grupo sem
            conta precisa voltar a ele depois de criar a conta. */}
        <Link
          href={proximo ? `/cadastro?proximo=${encodeURIComponent(proximo)}` : "/cadastro"}
          className="font-semibold text-brand transition hover:text-brand-hover">
          {t.criarConta}
        </Link>
      </p>
    </form>
  );
}
