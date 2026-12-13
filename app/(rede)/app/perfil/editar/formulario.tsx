"use client";

import { Camera } from "lucide-react";
import { useActionState, useRef, useState, useTransition } from "react";

import { Avatar } from "@/components/avatar";
import { useRede } from "@/components/rede/provedor";
import { Button, Input, Textarea } from "@/components/ui";
import { prepararFoto } from "@/lib/imagem";

import { mudarPrivacidade, removerFoto, salvarPerfil, trocarFoto, type EstadoDoPerfil } from "./actions";

const INICIAL: EstadoDoPerfil = {};

export function FormularioDoPerfil({ nome, usuario, bio }: { nome: string; usuario: string; bio: string }) {
  const { t } = useRede();
  const e = t.editar;
  const [estado, acao, salvando] = useActionState(salvarPerfil, INICIAL);

  return (
    <form action={acao} noValidate className="space-y-4">
      <Input name="nome" label={e.nome} defaultValue={nome} maxLength={60} autoComplete="name" error={estado.erros?.nome} />
      <Input
        name="usuario"
        label={e.usuario}
        defaultValue={usuario}
        maxLength={21}
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        hint={e.usuarioAjuda}
        error={estado.erros?.usuario}
      />
      <Textarea name="bio" label={e.bio} defaultValue={bio} maxLength={160} rows={3} placeholder={e.bioPlaceholder} error={estado.erros?.bio} />
      {estado.erro ? (
        <p role="alert" className="text-[13px] font-semibold text-danger">
          {estado.erro}
        </p>
      ) : null}
      {estado.salvo ? (
        <p role="status" className="text-[13px] font-semibold text-success">
          {e.salvo}
        </p>
      ) : null}
      <Button type="submit" block disabled={salvando}>
        {salvando ? e.salvando : e.salvar}
      </Button>
    </form>
  );
}

/**
 * A foto de perfil, trocada na hora. Sobe reduzida a 512px num `FormData`
 * montado aqui (o maior círculo tem 80px — 08/10 e 09/10).
 */
export function TrocaDeFoto({ foto, iniciais }: { foto: string | null; iniciais: string }) {
  const { t } = useRede();
  const e = t.editar;
  const seletor = useRef<HTMLInputElement>(null);
  const [previa, setPrevia] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, iniciar] = useTransition();

  function escolher(arquivo: File | undefined) {
    if (!arquivo) return;
    setErro(null);
    iniciar(async () => {
      try {
        const pronta = await prepararFoto(arquivo, 512);
        setPrevia(URL.createObjectURL(pronta));
        const dados = new FormData();
        dados.set("foto", pronta);
        const r = await trocarFoto(dados);
        if (r.erro) {
          setErro(r.erro);
          setPrevia(null);
        }
      } catch {
        setErro(e.erros.foto);
      }
    });
  }

  const atual = previa ?? foto;
  return (
    <div className="flex items-center gap-4">
      <Avatar foto={atual} iniciais={iniciais} className="size-20 bg-brand-soft text-[24px] font-extrabold text-brand" />
      <div className="space-y-1">
        <input ref={seletor} type="file" accept="image/*" className="sr-only" tabIndex={-1} aria-hidden onChange={(ev) => escolher(ev.target.files?.[0])} />
        <Button type="button" variant="secondary" disabled={enviando} onClick={() => seletor.current?.click()}>
          <Camera aria-hidden size={17} /> {e.trocarFoto}
        </Button>
        {atual ? (
          <Button
            type="button"
            variant="ghost"
            disabled={enviando}
            onClick={() =>
              iniciar(async () => {
                setPrevia(null);
                await removerFoto();
              })
            }
          >
            {e.removerFoto}
          </Button>
        ) : null}
        {erro ? (
          <p role="alert" className="text-[12.5px] font-semibold text-danger">
            {erro}
          </p>
        ) : null}
      </div>
    </div>
  );
}

/**
 * O interruptor da conta privada. Troca na hora, sem botão "Salvar" (como a
 * foto), e volta atrás se o servidor não gravou.
 */
export function ContaPrivada({ privado }: { privado: boolean }) {
  const { t } = useRede();
  const [ligado, setLigado] = useState(privado);
  const [mudando, iniciar] = useTransition();

  return (
    <div className="flex items-start gap-3">
      <div className="min-w-0 flex-1">
        <p id="conta-privada" className="text-[15px] font-semibold text-ink">
          {t.editar.contaPrivada}
        </p>
        <p id="conta-privada-ajuda" className="mt-0.5 text-[13px] leading-relaxed text-ink-3">
          {t.editar.contaPrivadaAjuda}
        </p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={ligado}
        aria-labelledby="conta-privada"
        aria-describedby="conta-privada-ajuda"
        disabled={mudando}
        onClick={() => {
          const novo = !ligado;
          setLigado(novo);
          iniciar(async () => {
            if (!(await mudarPrivacidade(novo))) setLigado(!novo);
          });
        }}
        className={`relative mt-0.5 inline-flex h-8 w-[52px] shrink-0 items-center rounded-full transition-colors disabled:opacity-60 ${
          ligado ? "bg-brand" : "bg-border-strong"
        }`}
      >
        <span
          aria-hidden
          className={`absolute left-1 size-6 rounded-full bg-surface shadow-cartao transition-transform ${
            ligado ? "translate-x-5" : ""
          }`}
        />
      </button>
    </div>
  );
}
