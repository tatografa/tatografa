"use client";

import { Camera } from "lucide-react";
import { startTransition, useActionState, useEffect, useRef, useState } from "react";

import { FotoDoGrupo } from "@/components/rede/foto-do-grupo";
import { useRede } from "@/components/rede/provedor";
import { Button, Card, Input } from "@/components/ui";
import { MAXIMO_DO_NOME_DO_GRUPO } from "@/lib/domain/grupo";
import { prepararFoto } from "@/lib/imagem";
import { cn } from "@/lib/utils";

import { criarGrupo, editarGrupo, type EstadoDaEdicao, type EstadoDoNovoGrupo } from "./actions";

type Estado = EstadoDoNovoGrupo & EstadoDaEdicao;

/**
 * Criar e editar um grupo: nome, foto, quem pode entrar e — só ao criar — as
 * datas do desafio (mudá-las depois mudaria o ranking de quem já registrou).
 *
 * A foto é estado da tela (reduzida no aparelho a 800px) e vai no `FormData`
 * montado no envio — por isso `onSubmit` + `startTransition`, e não
 * `action={...}`: o reset do React no fim da ação apagaria a escolha (regra de
 * 14/12). Na edição, `foto_acao` diz ao servidor se a foto fica, troca ou sai.
 */
export function FormularioDoGrupo({
  grupoId,
  inicial,
  inicio,
  fim,
}: {
  /** Presente na edição. */
  grupoId?: string;
  inicial?: { nome: string; privado: boolean; foto: string | null };
  /** Só ao criar. */
  inicio?: string;
  fim?: string;
}) {
  const { t } = useRede();
  const g = t.grupos;
  const editando = Boolean(grupoId);
  const [estado, enviarAcao, enviando] = useActionState<Estado, FormData>(
    (anterior, dados) => (editando ? editarGrupo(anterior, dados) : criarGrupo(anterior, dados)),
    {},
  );

  const [foto, setFoto] = useState<File | null>(null);
  const [previa, setPrevia] = useState<string | null>(inicial?.foto ?? null);
  const [erroDaFoto, setErroDaFoto] = useState(false);
  const [privado, setPrivado] = useState(inicial?.privado ?? true);
  const seletor = useRef<HTMLInputElement>(null);

  useEffect(
    () => () => {
      if (previa?.startsWith("blob:")) URL.revokeObjectURL(previa);
    },
    [previa],
  );

  async function escolher(arquivo: File | undefined) {
    if (!arquivo) return;
    setErroDaFoto(false);
    try {
      const pronta = await prepararFoto(arquivo, 800);
      setFoto(pronta);
      setPrevia(URL.createObjectURL(pronta));
    } catch {
      setErroDaFoto(true);
    }
  }

  function remover() {
    setFoto(null);
    setPrevia(null);
  }

  function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const dados = new FormData(evento.currentTarget);
    if (foto) {
      dados.set("foto", foto);
      dados.set("foto_acao", "trocar");
    } else {
      dados.set("foto_acao", previa ? "manter" : "remover");
    }
    startTransition(() => enviarAcao(dados));
  }

  const opcoes = [
    { valor: "sim", titulo: g.fechado, apoio: g.fechadoApoio, marcado: privado },
    { valor: "nao", titulo: g.aberto, apoio: g.abertoApoio, marcado: !privado },
  ];

  return (
    <form onSubmit={enviar} noValidate>
      {grupoId ? <input type="hidden" name="grupo" value={grupoId} /> : null}
      <Card className="space-y-5 p-4">
        <section aria-labelledby="titulo-foto-grupo" className="flex items-center gap-4">
          <FotoDoGrupo foto={previa} className="size-20" />
          <div className="min-w-0 space-y-1.5">
            <h2 id="titulo-foto-grupo" className="eyebrow text-ink-3">
              {g.foto}
            </h2>
            <input
              ref={seletor}
              type="file"
              accept="image/*"
              className="sr-only"
              tabIndex={-1}
              aria-hidden
              onChange={(ev) => escolher(ev.target.files?.[0])}
            />
            <div className="flex flex-wrap gap-2">
              <Button type="button" variant="secondary" size="sm" onClick={() => seletor.current?.click()}>
                <Camera aria-hidden size={15} /> {previa ? g.trocarFoto : g.escolherFoto}
              </Button>
              {previa ? (
                <Button type="button" variant="ghost" size="sm" onClick={remover}>
                  {g.removerFoto}
                </Button>
              ) : null}
            </div>
          </div>
        </section>
        {erroDaFoto || estado.erros?.foto ? (
          <p role="alert" className="-mt-2 text-[13px] font-semibold text-danger">
            {estado.erros?.foto ?? g.erroFoto}
          </p>
        ) : null}

        <Input
          name="nome"
          label={g.nome}
          placeholder={g.nomePlaceholder}
          defaultValue={inicial?.nome}
          maxLength={MAXIMO_DO_NOME_DO_GRUPO}
          autoComplete="off"
          error={estado.erros?.nome}
        />

        {editando ? null : (
          <>
            <div className="grid grid-cols-2 gap-3">
              <Input name="inicio" type="date" label={g.inicio} defaultValue={inicio} />
              <Input name="fim" type="date" label={g.fim} defaultValue={fim} />
            </div>
            {estado.erros?.datas ? (
              <p role="alert" className="text-[13px] font-semibold text-danger">
                {estado.erros.datas}
              </p>
            ) : null}
          </>
        )}

        <fieldset className="space-y-2">
          <legend className="eyebrow mb-1 text-ink-3">{g.tipo}</legend>
          {opcoes.map((o) => (
            <label
              key={o.valor}
              className={cn(
                "flex min-h-12 cursor-pointer items-start gap-3 rounded-[12px] border bg-surface px-3 py-2.5",
                o.marcado ? "border-ink" : "border-border",
              )}
            >
              <input
                type="radio"
                name="privado"
                value={o.valor}
                checked={o.marcado}
                onChange={() => setPrivado(o.valor === "sim")}
                className="mt-0.5 size-5 accent-brand"
              />
              <span className="min-w-0">
                <span className="block text-[15px] font-semibold text-ink">{o.titulo}</span>
                <span className="block text-[13px] text-ink-3">{o.apoio}</span>
              </span>
            </label>
          ))}
          <p className="text-[12.5px] text-ink-4">{g.conviteSempre}</p>
        </fieldset>

        {editando ? null : <p className="text-[13px] leading-relaxed text-ink-3">{g.rankingApoio}</p>}
        {estado.erro ? (
          <p role="alert" className="text-[13px] font-semibold text-danger">
            {estado.erro}
          </p>
        ) : null}
        <Button type="submit" block disabled={enviando}>
          {editando ? (enviando ? g.salvando : g.salvar) : enviando ? g.criando : g.criarBotao}
        </Button>
      </Card>
    </form>
  );
}
