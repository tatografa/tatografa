"use client";

import { Camera, Minus, Plus, Trash2 } from "lucide-react";
import { useActionState, useEffect, useId, useRef, useState, useTransition } from "react";

import { useRede } from "@/components/rede/provedor";
import { Button, Input, Textarea } from "@/components/ui";
import { MAXIMO_DE_EXERCICIOS, MAXIMO_DE_SERIES, type Rascunho } from "@/lib/domain/hevy";
import { pontosPrevistos } from "@/lib/domain/pontos";
import { prepararFoto } from "@/lib/imagem";
import { preencher } from "@/lib/i18n/texto";

import { publicar, type EstadoDaPublicacao } from "./actions";

const INICIAL: EstadoDaPublicacao = {};

type SerieEditavel = { repeticoes: string; cargaKg: string };
type ExercicioEditavel = { chave: number; nome: string; series: SerieEditavel[] };

/** "62,5" e "62.5" valem o mesmo; vazio é "não informado", não zero. */
function numero(texto: string, inteiro: boolean): number | null {
  const limpo = texto.trim().replace(",", ".");
  if (!limpo) return null;
  const n = inteiro ? Number.parseInt(limpo, 10) : Number.parseFloat(limpo);
  return Number.isFinite(n) ? n : null;
}

let proximaChave = 1;

function doRascunho(r: Rascunho | null): ExercicioEditavel[] {
  if (!r) return [];
  return r.exercicios.map((e) => ({
    chave: proximaChave++,
    nome: e.nome,
    series: e.series.map((s) => ({
      repeticoes: s.repeticoes != null ? String(s.repeticoes) : "",
      cargaKg: s.cargaKg != null ? String(s.cargaKg) : "",
    })),
  }));
}

/**
 * O formulário de postar treino.
 *
 * **A foto vai no `FormData` montado aqui, não num campo do formulário** — a
 * lição de 08/10: o arquivo que conta é o reduzido por `prepararFoto`, e um
 * `<input type=file>` mandaria o original. O envio é cancelado e refeito com a
 * foto certa dentro.
 *
 * Os exercícios são estado da tela e vão como JSON num campo só: a lista muda
 * de tamanho, e campos com índice no nome são onde a ordem se perde.
 */
export function FormularioDePublicar({
  rascunho,
  aviso,
  sugestoes,
}: {
  rascunho: Rascunho | null;
  aviso: string | null;
  sugestoes: string[];
}) {
  const { t } = useRede();
  const p = t.publicar;
  const [estado, acao, publicando] = useActionState(publicar, INICIAL);
  const [, iniciar] = useTransition();

  const [foto, setFoto] = useState<File | null>(null);
  const [previa, setPrevia] = useState<string | null>(null);
  const [erroDaFoto, setErroDaFoto] = useState(false);
  const [exercicios, setExercicios] = useState<ExercicioEditavel[]>(() => doRascunho(rascunho));
  const seletor = useRef<HTMLInputElement>(null);
  const idDaLista = useId();

  useEffect(() => () => {
    if (previa) URL.revokeObjectURL(previa);
  }, [previa]);

  async function escolherFoto(arquivo: File | undefined) {
    if (!arquivo) return;
    setErroDaFoto(false);
    try {
      const pronta = await prepararFoto(arquivo);
      setFoto(pronta);
      setPrevia(URL.createObjectURL(pronta));
    } catch {
      setErroDaFoto(true);
    }
  }

  const comNome = exercicios.filter((e) => e.nome.trim());
  const previstos = pontosPrevistos(foto !== null, comNome.length);

  function alterar(chave: number, mudar: (e: ExercicioEditavel) => ExercicioEditavel) {
    setExercicios((lista) => lista.map((e) => (e.chave === chave ? mudar(e) : e)));
  }

  function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const dados = new FormData(evento.currentTarget);
    if (foto) dados.set("foto", foto);
    dados.set(
      "exercicios",
      JSON.stringify(
        comNome.map((e) => ({
          nome: e.nome.trim(),
          series: e.series
            .map((s) => ({ repeticoes: numero(s.repeticoes, true), cargaKg: numero(s.cargaKg, false) }))
            .filter((s) => s.repeticoes != null || s.cargaKg != null),
        })),
      ),
    );
    iniciar(() => acao(dados));
  }

  return (
    <form onSubmit={enviar} noValidate className="space-y-5">
      {aviso ? (
        <p role="status" className="rounded-card bg-brand-tint px-4 py-3 text-[13.5px] font-semibold text-ink-2">
          {aviso}
        </p>
      ) : null}

      {rascunho ? (
        <>
          <input type="hidden" name="fonte" value={rascunho.fonte} />
          <input type="hidden" name="externo_id" value={rascunho.externoId ?? ""} />
          <input type="hidden" name="iniciado_em" value={rascunho.iniciadoEm ?? ""} />
        </>
      ) : null}

      <section aria-labelledby="titulo-foto">
        <h2 id="titulo-foto" className="eyebrow mb-1.5 text-ink-3">
          {p.foto}
        </h2>
        <input
          ref={seletor}
          type="file"
          accept="image/*"
          className="sr-only"
          tabIndex={-1}
          aria-hidden
          onChange={(e) => escolherFoto(e.target.files?.[0])}
        />
        {previa ? (
          <div className="overflow-hidden rounded-card border border-border-soft">
            {/* eslint-disable-next-line @next/next/no-img-element -- prévia local (blob:) */}
            <img src={previa} alt="" className="aspect-[4/5] w-full object-cover" />
            <Button type="button" variant="ghost" block onClick={() => seletor.current?.click()}>
              {p.trocarFoto}
            </Button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => seletor.current?.click()}
            className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 rounded-card border-2 border-dashed border-border-strong bg-surface text-ink-3 transition hover:border-ink hover:text-ink"
          >
            <Camera aria-hidden size={30} />
            <span className="text-[14.5px] font-bold">{p.tirarFoto}</span>
            <span className="text-[12.5px]">{p.fotoAjuda}</span>
          </button>
        )}
        {erroDaFoto ? (
          <p role="alert" className="mt-1.5 text-[12.5px] font-semibold text-danger">
            {p.erros.foto}
          </p>
        ) : null}
      </section>

      <Input
        name="titulo"
        label={p.nomeDoTreino}
        placeholder={p.nomePlaceholder}
        defaultValue={rascunho?.titulo ?? ""}
        maxLength={60}
        required
        error={estado.erroDoTitulo}
      />

      <Input
        name="duracao"
        label={p.duracao}
        hint={p.duracaoAjuda}
        type="number"
        inputMode="numeric"
        min={1}
        max={600}
        defaultValue={rascunho?.duracaoMin ?? ""}
      />

      <section aria-labelledby="titulo-exercicios" className="space-y-3">
        <div>
          <h2 id="titulo-exercicios" className="eyebrow text-ink-3">
            {p.exercicios}
          </h2>
          <p className="mt-1 text-[12.5px] text-ink-4">{p.exerciciosAjuda}</p>
        </div>

        <datalist id={idDaLista}>
          {sugestoes.map((nome) => (
            <option key={nome} value={nome} />
          ))}
        </datalist>

        {exercicios.map((ex, i) => (
          <fieldset key={ex.chave} className="rounded-card border border-border-soft bg-surface p-3">
            <legend className="sr-only">
              {p.exercicios} {i + 1}
            </legend>
            <div className="flex items-center gap-2">
              <input
                value={ex.nome}
                onChange={(e) => alterar(ex.chave, (x) => ({ ...x, nome: e.target.value }))}
                list={idDaLista}
                maxLength={80}
                placeholder={p.exercicioPlaceholder}
                aria-label={`${p.exercicios} ${i + 1}`}
                className="h-11 min-w-0 flex-1 rounded-input border-[1.5px] border-border bg-surface px-3 text-[14.5px] font-semibold text-ink placeholder:font-normal placeholder:text-ink-4 focus:border-ink focus:outline-none"
              />
              <button
                type="button"
                aria-label={p.removerExercicio}
                onClick={() => setExercicios((lista) => lista.filter((x) => x.chave !== ex.chave))}
                className="flex size-11 shrink-0 items-center justify-center rounded-full text-ink-4 hover:bg-canvas-sunken hover:text-ink"
              >
                <Trash2 aria-hidden size={17} />
              </button>
            </div>

            {ex.series.length ? (
              <div aria-hidden className="mt-2 flex items-center gap-2 pr-12 text-[11px] font-semibold tracking-[0.04em] text-ink-4 uppercase">
                <span className="w-6" />
                <span className="flex-1 pl-1">{p.carga}</span>
                <span className="w-3" />
                <span className="flex-1 pl-1">{p.repeticoes}</span>
              </div>
            ) : null}
            {ex.series.length ? (
              <ol className="mt-1 space-y-1.5">
                {ex.series.map((s, j) => (
                  <li key={j} className="flex items-center gap-2">
                    <span className="w-6 text-center text-[12.5px] font-semibold text-ink-4 tabular-nums">{j + 1}</span>
                    <input
                      value={s.cargaKg}
                      onChange={(e) =>
                        alterar(ex.chave, (x) => ({
                          ...x,
                          series: x.series.map((y, k) => (k === j ? { ...y, cargaKg: e.target.value } : y)),
                        }))
                      }
                      inputMode="decimal"
                      placeholder={p.carga}
                      aria-label={`${p.carga}, ${t.publicacao.serie} ${j + 1}`}
                      className="h-10 w-full min-w-0 rounded-input border-[1.5px] border-border bg-surface px-3 text-[14px] text-ink tabular-nums placeholder:text-ink-4 focus:border-ink focus:outline-none"
                    />
                    <span aria-hidden className="text-ink-4">×</span>
                    <input
                      value={s.repeticoes}
                      onChange={(e) =>
                        alterar(ex.chave, (x) => ({
                          ...x,
                          series: x.series.map((y, k) => (k === j ? { ...y, repeticoes: e.target.value } : y)),
                        }))
                      }
                      inputMode="numeric"
                      placeholder={p.repeticoes}
                      aria-label={`${p.repeticoes}, ${t.publicacao.serie} ${j + 1}`}
                      className="h-10 w-full min-w-0 rounded-input border-[1.5px] border-border bg-surface px-3 text-[14px] text-ink tabular-nums placeholder:text-ink-4 focus:border-ink focus:outline-none"
                    />
                    <button
                      type="button"
                      aria-label={`${p.removerSerie} ${j + 1}`}
                      onClick={() => alterar(ex.chave, (x) => ({ ...x, series: x.series.filter((_, k) => k !== j) }))}
                      className="flex size-10 shrink-0 items-center justify-center rounded-full text-ink-4 hover:bg-canvas-sunken hover:text-ink"
                    >
                      <Minus aria-hidden size={16} />
                    </button>
                  </li>
                ))}
              </ol>
            ) : null}

            {ex.series.length < MAXIMO_DE_SERIES ? (
              <button
                type="button"
                onClick={() =>
                  alterar(ex.chave, (x) => ({
                    ...x,
                    // A série nova repete a anterior: quase sempre é a mesma carga.
                    series: [...x.series, x.series.at(-1) ? { ...x.series.at(-1)! } : { repeticoes: "", cargaKg: "" }],
                  }))
                }
                className="mt-2 inline-flex min-h-10 items-center gap-1 rounded-full px-2 text-[13px] font-semibold text-ink-3 hover:bg-canvas-sunken hover:text-ink"
              >
                <Plus aria-hidden size={15} /> {p.adicionarSerie}
              </button>
            ) : null}
          </fieldset>
        ))}

        {exercicios.length < MAXIMO_DE_EXERCICIOS ? (
          <Button
            type="button"
            variant="secondary"
            block
            onClick={() => setExercicios((lista) => [...lista, { chave: proximaChave++, nome: "", series: [] }])}
          >
            <Plus aria-hidden size={17} /> {p.adicionarExercicio}
          </Button>
        ) : null}
      </section>

      <Textarea
        name="legenda"
        label={p.legenda}
        placeholder={p.legendaPlaceholder}
        maxLength={500}
        rows={3}
      />

      {estado.erro ? (
        <p role="alert" className="rounded-[9px] bg-danger-bg px-3 py-2.5 text-[13px] font-semibold text-danger">
          {estado.erro}
        </p>
      ) : null}

      <div className="space-y-2">
        <p className="text-center text-[13px] text-ink-3">
          {previstos ? preencher(p.previsao, { n: previstos }) : p.previsaoSemFoto}
        </p>
        <Button type="submit" size="lg" block disabled={publicando}>
          {publicando ? p.publicando : p.botao}
        </Button>
      </div>
    </form>
  );
}
