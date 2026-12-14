"use client";

import Link from "next/link";
import { startTransition, useActionState, useState } from "react";

import { Button, Input } from "@/components/ui";

import { cadastrar, type EstadoAuth } from "../actions";
import { SENHA_MINIMA } from "@/lib/domain/senha";
import type { TextosDaAutenticacao } from "@/lib/i18n/autenticacao";
import { AceiteDosTermos } from "@/components/aceite-dos-termos";

const INICIAL: EstadoAuth = {};

export function FormularioCadastro({
  textos: t,
  aceite,
  dicaDaSenha,
  proximo,
}: {
  textos: TextosDaAutenticacao["cadastro"];
  aceite: TextosDaAutenticacao["aceite"];
  dicaDaSenha: string;
  /** Para onde ir depois (o convite de grupo que trouxe a pessoa até aqui). */
  proximo?: string;
}) {
  const [estado, acao, enviando] = useActionState(cadastrar, INICIAL);
  // Controlado para a marcação sobreviver a um erro do servidor. Ter que
  // remarcar o aceite por causa de um e-mail inválido é o tipo de atrito que
  // faz a pessoa clicar sem ler.
  const [aceitouTermos, setAceitouTermos] = useState(false);

  if (estado.sucesso === "confirme-email") {
    return (
      <div className="space-y-5 text-center">
        <div className="mx-auto flex size-13 items-center justify-center rounded-[15px] bg-brand-soft text-[22px] font-bold text-brand">
          ✓
        </div>
        <h1 className="text-[24px] font-extrabold tracking-[-0.02em] text-ink">
          {t.confirmeTitulo}
        </h1>
        <p className="text-[14px] font-medium leading-[1.6] text-ink-3">
          {t.confirmeAntes}{" "}
          <strong className="text-ink">{estado.campos?.email}</strong>
          {t.confirmeDepois}
        </p>
        <Link href="/entrar" className="block">
          <Button variant="secondary" block>
            {t.voltarAoLogin}
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <form
      noValidate
      className="space-y-7"
      // Envio por `onSubmit`, e não por `action={acao}`: com `action` o React
      // reseta o formulário quando a ação termina, e o reset desmarcava a
      // caixinha do aceite **na tela** (o estado continuava marcado) e apagava a
      // senha — achado no teste de 14/12, quando o e-mail de confirmação falhou e
      // a pessoa voltou a um formulário pela metade. Assim, quem tenta de novo
      // encontra tudo como deixou.
      onSubmit={(e) => {
        e.preventDefault();
        const dados = new FormData(e.currentTarget);
        startTransition(() => acao(dados));
      }}
    >
      {proximo ? <input type="hidden" name="proximo" value={proximo} /> : null}
      <header className="space-y-2">
        <h1 className="text-[25px] font-extrabold tracking-[-0.02em] text-ink">
          {t.titulo}
        </h1>
        <p className="text-[14px] font-medium text-ink-3">{t.apoio}</p>
      </header>

      <div className="space-y-4">
        <Input
          label={t.nome}
          name="nome"
          autoComplete="name"
          placeholder={t.nomePlaceholder}
          defaultValue={estado.campos?.nome}
          error={estado.errosPorCampo?.nome}
          required
        />

        <Input
          label={t.usuario}
          name="usuario"
          autoComplete="username"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          maxLength={21}
          placeholder="seu.usuario"
          hint={t.usuarioAjuda}
          defaultValue={estado.campos?.usuario}
          error={estado.errosPorCampo?.usuario}
          required
        />

        <Input
          label={t.email}
          name="email"
          type="email"
          autoComplete="email"
          placeholder={t.emailPlaceholder}
          defaultValue={estado.campos?.email}
          error={estado.errosPorCampo?.email}
          required
        />

        <Input
          label={t.senha}
          name="senha"
          type="password"
          autoComplete="new-password"
          placeholder="••••••••"
          hint={dicaDaSenha}
          error={estado.errosPorCampo?.senha}
          minLength={SENHA_MINIMA}
          required
        />

        <AceiteDosTermos
          marcado={aceitouTermos}
          aoMarcar={setAceitouTermos}
          textos={aceite}
          erro={estado.errosPorCampo?.termos}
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
          {enviando ? t.criando : t.botao}
        </Button>
      </div>

      <p className="text-center text-[13.5px] font-medium text-ink-3">
        {t.jaTemConta}{" "}
        <Link
          href={proximo ? `/entrar?proximo=${encodeURIComponent(proximo)}` : "/entrar"}
          className="font-semibold text-brand transition hover:text-brand-hover"
        >
          {t.entrar}
        </Link>
      </p>
    </form>
  );
}
