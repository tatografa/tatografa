import { Logo } from "@/components/logo";

/**
 * A tela que o service worker serve quando a navegação falha.
 *
 * Precisa ser **pública e sem dado nenhum**: é a única página que o app guarda
 * no cache do navegador, e o cache é do aparelho, não da pessoa. Qualquer coisa
 * pessoal aqui seria mostrada para quem pegasse o celular depois.
 *
 * Também precisa ser estática — sem `exigirPerfil()`, sem consulta. Ela é
 * servida justamente quando não há rede para consultar nada.
 */
export default function Offline() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-canvas px-6 pt-[env(safe-area-inset-top)] text-center">
      <Logo size={32} />

      <h1 className="mt-8 text-[22px] font-extrabold tracking-[-0.02em] text-ink">
        Sem conexão
      </h1>

      <p className="mx-auto mt-2 max-w-[320px] text-[14px] leading-relaxed text-ink-3">
        Não deu para carregar esta tela agora. Assim que a internet voltar, é só
        recarregar.
      </p>

    </div>
  );
}
