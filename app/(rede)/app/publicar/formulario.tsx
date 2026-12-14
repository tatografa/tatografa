"use client";

import { Camera, Minus, Plus, Trash2 } from "lucide-react";
import { useActionState, useEffect, useId, useRef, useState, useTransition } from "react";

import { useRede } from "@/components/rede/provedor";
import { Button, Input, Textarea } from "@/components/ui";
import { MAXIMO_DE_EXERCICIOS, MAXIMO_DE_SERIES } from "@/lib/domain/publicacao";
import { DURACAO_MAXIMA_DO_VIDEO, TAMANHO_MAXIMO_DO_VIDEO, TIPOS_DE_VIDEO } from "@/lib/domain/midia";
import { pontosPrevistos } from "@/lib/domain/pontos";
import { CACHE_DA_FOTO } from "@/lib/domain/publicacao";
import { prepararFoto } from "@/lib/imagem";
import { preencher } from "@/lib/i18n/texto";
import { createClient } from "@/lib/supabase/client";

import { prepararEnvioDeVideo, publicar, type EstadoDaPublicacao } from "./actions";

const INICIAL: EstadoDaPublicacao = {};

type SerieEditavel = { repeticoes: string; cargaKg: string };
type ExercicioEditavel = { chave: number; nome: string; series: SerieEditavel[] };

/** O que a edição pré-preenche. A publicação em branco não passa nada disto. */
export type Preenchimento = {
  titulo: string;
  legenda: string;
  duracao: string;
  fotoUrl: string | null;
  /** A mídia atual é um vídeo. */
  video: boolean;
  exercicios: { nome: string; series: { repeticoes: string; cargaKg: string }[] }[];
  noPerfil: boolean;
  gruposMarcados: string[];
};

/** "62,5" e "62.5" valem o mesmo; vazio é "não informado", não zero. */
function numero(texto: string, inteiro: boolean): number | null {
  const limpo = texto.trim().replace(",", ".");
  if (!limpo) return null;
  const n = inteiro ? Number.parseInt(limpo, 10) : Number.parseFloat(limpo);
  return Number.isFinite(n) ? n : null;
}

let proximaChave = 1;

/**
 * A duração do vídeo, lida no aparelho. Nulo quando o navegador não consegue
 * ler (um MOV em HEVC no Chrome, por exemplo): aí vale só o teto de tamanho,
 * que o bucket confere de novo.
 */
function duracaoDoVideo(arquivo: File): Promise<number | null> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(arquivo);
    const video = document.createElement("video");
    const fim = (valor: number | null) => {
      URL.revokeObjectURL(url);
      resolve(valor);
    };
    video.preload = "metadata";
    video.onloadedmetadata = () => fim(Number.isFinite(video.duration) ? video.duration : null);
    video.onerror = () => fim(null);
    video.src = url;
  });
}

/**
 * O formulário de postar treino — e, com `inicial`/`publicacaoId`, o de editar.
 *
 * **Foto ou vídeo.** A foto é reduzida no aparelho e vai no `FormData` para a
 * ação. O vídeo não cabe numa Server Action: no envio, ele sobe do navegador
 * direto para o bucket (`prepararEnvioDeVideo` dá o endereço) e a ação recebe
 * só o caminho (`video_path`). O caminho fica guardado: se a ação recusar (nome
 * vazio, sem destino), tentar de novo não sobe o vídeo outra vez.
 *
 * **A foto vai no `FormData` montado aqui, não num campo do formulário** — a
 * lição de 08/10: o arquivo que conta é o reduzido por `prepararFoto`, e um
 * `<input type=file>` mandaria o original. O envio é cancelado e refeito com a
 * foto certa dentro.
 *
 * Na edição a foto tem três caminhos, ditos ao servidor por `foto_acao`: manter
 * a que já está, trocar por uma nova ou remover. A prévia começa na foto atual
 * (URL assinada); trocar ou remover sai no campo.
 *
 * Os exercícios são estado da tela e vão como JSON num campo só: a lista muda
 * de tamanho, e campos com índice no nome são onde a ordem se perde.
 */
export function FormularioDePublicar({
  sugestoes,
  grupos,
  grupoMarcado,
  contaPrivada,
  acao = publicar,
  inicial,
  publicacaoId,
}: {
  sugestoes: string[];
  grupos: { id: string; nome: string }[];
  grupoMarcado: string | null;
  contaPrivada: boolean;
  acao?: (anterior: EstadoDaPublicacao, formData: FormData) => Promise<EstadoDaPublicacao>;
  inicial?: Preenchimento;
  publicacaoId?: string;
}) {
  const { t } = useRede();
  const p = t.publicar;
  const editando = Boolean(inicial);
  const [estado, enviarAcao, enviando] = useActionState(acao, INICIAL);
  const [, iniciar] = useTransition();

  // Foto nova escolhida nesta tela (blob). Na edição, `previa` pode ser a foto
  // atual (URL assinada) sem haver blob novo.
  const [foto, setFoto] = useState<File | null>(null);
  const [previa, setPrevia] = useState<string | null>(inicial?.fotoUrl ?? null);
  const [previaEhVideo, setPreviaEhVideo] = useState(inicial?.video ?? false);
  const [erroDaFoto, setErroDaFoto] = useState<string | null>(null);
  const [enviandoVideo, setEnviandoVideo] = useState(false);
  // O vídeo que já subiu (e para onde): reaproveitado numa nova tentativa.
  const videoEnviado = useRef<{ arquivo: File; caminho: string } | null>(null);
  const [exercicios, setExercicios] = useState<ExercicioEditavel[]>(() =>
    (inicial?.exercicios ?? []).map((ex) => ({ chave: proximaChave++, nome: ex.nome, series: ex.series.map((s) => ({ ...s })) })),
  );
  const seletor = useRef<HTMLInputElement>(null);
  // O erro do nome some quando a pessoa volta a digitar: aviso que fica na tela
  // depois de corrigido faz parecer que a correção não valeu.
  const [tituloMexido, setTituloMexido] = useState(false);
  const idDaLista = useId();

  useEffect(
    () => () => {
      // Só a prévia local (blob:) precisa ser liberada; a URL assinada não.
      if (previa?.startsWith("blob:")) URL.revokeObjectURL(previa);
    },
    [previa],
  );

  async function escolherFoto(arquivo: File | undefined) {
    if (!arquivo) return;
    setErroDaFoto(null);
    if (arquivo.type.startsWith("video/")) {
      if (!TIPOS_DE_VIDEO[arquivo.type] || arquivo.size > TAMANHO_MAXIMO_DO_VIDEO) {
        setErroDaFoto(p.erros.video);
        return;
      }
      const duracao = await duracaoDoVideo(arquivo);
      // Meio segundo de folga: o celular grava "1:00" com 60,3 s.
      if (duracao != null && duracao > DURACAO_MAXIMA_DO_VIDEO + 0.5) {
        setErroDaFoto(p.erros.video);
        return;
      }
      setFoto(arquivo);
      setPreviaEhVideo(true);
      setPrevia((anterior) => {
        if (anterior?.startsWith("blob:")) URL.revokeObjectURL(anterior);
        return URL.createObjectURL(arquivo);
      });
      return;
    }
    try {
      const pronta = await prepararFoto(arquivo);
      setFoto(pronta);
      setPreviaEhVideo(false);
      setPrevia((anterior) => {
        if (anterior?.startsWith("blob:")) URL.revokeObjectURL(anterior);
        return URL.createObjectURL(pronta);
      });
    } catch {
      setErroDaFoto(p.erros.foto);
    }
  }

  /** Sobe o vídeo escolhido (uma vez só) e devolve o caminho no bucket. */
  async function subirVideo(arquivo: File): Promise<string | null> {
    if (videoEnviado.current?.arquivo === arquivo) return videoEnviado.current.caminho;
    const destino = await prepararEnvioDeVideo(arquivo.type, arquivo.size);
    if (!destino) return null;
    const { error } = await createClient()
      .storage.from("publicacoes")
      .uploadToSignedUrl(destino.caminho, destino.token, arquivo, {
        contentType: arquivo.type,
        cacheControl: CACHE_DA_FOTO,
      });
    if (error) return null;
    videoEnviado.current = { arquivo, caminho: destino.caminho };
    return destino.caminho;
  }

  function removerFoto() {
    setFoto(null);
    setPreviaEhVideo(false);
    setPrevia((anterior) => {
      if (anterior?.startsWith("blob:")) URL.revokeObjectURL(anterior);
      return null;
    });
  }

  const comNome = exercicios.filter((e) => e.nome.trim());
  const temFoto = previa !== null;
  const previstos = pontosPrevistos(temFoto, comNome.length);

  function alterar(chave: number, mudar: (e: ExercicioEditavel) => ExercicioEditavel) {
    setExercicios((lista) => lista.map((e) => (e.chave === chave ? mudar(e) : e)));
  }

  async function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setTituloMexido(false);
    setErroDaFoto(null);
    const dados = new FormData(evento.currentTarget);
    if (foto && previaEhVideo) {
      // Sem nome, a ação recusa antes de olhar a mídia: não vale subir 50 MB
      // para ouvir "dê um nome ao treino".
      if (String(dados.get("titulo") ?? "").trim()) {
        setEnviandoVideo(true);
        const caminho = await subirVideo(foto);
        setEnviandoVideo(false);
        if (!caminho) {
          setErroDaFoto(p.erros.envioVideo);
          return;
        }
        dados.set("video_path", caminho);
      }
      dados.set("foto_acao", "video");
    } else if (foto) {
      dados.set("foto", foto);
      dados.set("foto_acao", "trocar");
    } else if (!temFoto) {
      dados.set("foto_acao", "remover");
    } else {
      dados.set("foto_acao", "manter");
    }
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
    iniciar(() => enviarAcao(dados));
  }

  return (
    <form onSubmit={enviar} noValidate className="space-y-5">
      {publicacaoId ? <input type="hidden" name="publicacao" value={publicacaoId} /> : null}
      <section aria-labelledby="titulo-foto">
        <h2 id="titulo-foto" className="eyebrow mb-1.5 text-ink-3">
          {p.foto}
        </h2>
        <input
          ref={seletor}
          type="file"
          accept="image/*,video/*"
          className="sr-only"
          tabIndex={-1}
          aria-hidden
          onChange={(e) => escolherFoto(e.target.files?.[0])}
        />
        {previa ? (
          <div className="overflow-hidden rounded-card border border-border-soft">
            {previaEhVideo ? (
              <video
                // `#t=0.1`: o Safari mostra o primeiro quadro, não um retângulo preto.
                src={previa.startsWith("blob:") ? previa : `${previa}#t=0.1`}
                controls
                playsInline
                preload="metadata"
                className="aspect-[4/5] w-full bg-ink object-contain"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element -- prévia local (blob:) ou URL assinada
              <img src={previa} alt="" className="aspect-[4/5] w-full object-cover" />
            )}
            <div className="flex divide-x divide-border-soft">
              <Button type="button" variant="ghost" block onClick={() => seletor.current?.click()}>
                {p.trocarFoto}
              </Button>
              {editando ? (
                <Button type="button" variant="ghost" block onClick={removerFoto}>
                  {p.removerFoto}
                </Button>
              ) : null}
            </div>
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
            {erroDaFoto}
          </p>
        ) : null}
      </section>

      <Input
        name="titulo"
        label={p.nomeDoTreino}
        placeholder={p.nomePlaceholder}
        defaultValue={inicial?.titulo}
        maxLength={60}
        required
        onChange={() => setTituloMexido(true)}
        error={tituloMexido ? undefined : estado.erroDoTitulo}
      />

      <Input
        name="duracao"
        label={p.duracao}
        hint={p.duracaoAjuda}
        type="number"
        inputMode="numeric"
        min={1}
        max={600}
        defaultValue={inicial?.duracao}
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
              {p.exercicio} {i + 1}
            </legend>
            <div className="flex items-center gap-2">
              <input
                value={ex.nome}
                onChange={(e) => alterar(ex.chave, (x) => ({ ...x, nome: e.target.value }))}
                list={idDaLista}
                maxLength={80}
                placeholder={p.exercicioPlaceholder}
                aria-label={`${p.exercicio} ${i + 1}`}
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
        defaultValue={inicial?.legenda}
        maxLength={500}
        rows={3}
      />

      {/*
        Onde registrar. Sem grupo nenhum, a pergunta não aparece: o perfil é o
        único destino, e um quadradinho sozinho e marcado é controle sem escolha.
        Desmarcar o perfil com um grupo marcado deixa o registro só no grupo.
      */}
      {grupos.length ? (
        <fieldset className="space-y-2">
          <legend className="eyebrow mb-1">{p.destino}</legend>
          <p className="text-[13px] text-ink-3">{p.destinoAjuda}</p>
          <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-[12px] border border-border bg-surface px-3 py-2.5">
            <input type="checkbox" name="no_perfil" defaultChecked={inicial?.noPerfil ?? true} className="size-5 accent-brand" />
            <span className="min-w-0">
              <span className="block text-[15px] font-semibold text-ink">{p.noPerfil}</span>
              <span className="block text-[13px] text-ink-3">{contaPrivada ? p.noPerfilPrivado : p.noPerfilPublico}</span>
            </span>
          </label>
          {grupos.map((g) => (
            <label
              key={g.id}
              className="flex min-h-12 cursor-pointer items-center gap-3 rounded-[12px] border border-border bg-surface px-3 py-2.5"
            >
              <input
                type="checkbox"
                name="grupos"
                value={g.id}
                defaultChecked={inicial ? inicial.gruposMarcados.includes(g.id) : g.id === grupoMarcado}
                className="size-5 accent-brand"
              />
              <span className="min-w-0">
                <span className="block truncate text-[15px] font-semibold text-ink">{g.nome}</span>
                <span className="block text-[13px] text-ink-3">{p.noGrupo}</span>
              </span>
            </label>
          ))}
        </fieldset>
      ) : (
        <input type="hidden" name="no_perfil" value={inicial && !inicial.noPerfil ? "" : "on"} />
      )}

      {estado.erro ? (
        <p role="alert" className="rounded-[9px] bg-danger-bg px-3 py-2.5 text-[13px] font-semibold text-danger">
          {estado.erro}
        </p>
      ) : null}

      <div className="space-y-2">
        <p className="text-center text-[13px] text-ink-3">
          {previstos ? preencher(p.previsao, { n: previstos }) : p.previsaoSemFoto}
        </p>
        <Button type="submit" size="lg" block disabled={enviando || enviandoVideo}>
          {enviandoVideo
            ? p.enviandoVideo
            : enviando
              ? editando
                ? p.salvando
                : p.publicando
              : editando
                ? p.botaoEditar
                : p.botao}
        </Button>
      </div>
    </form>
  );
}
