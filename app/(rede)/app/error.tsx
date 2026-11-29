"use client";

import { AvisoDeFalha } from "@/components/aviso-de-falha";
import { useRede } from "@/components/rede/provedor";

/** Falha dentro do app. Mora dentro do layout, então o idioma chega pelo provedor. */
export default function ErroDaRede({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  const { t } = useRede();
  return (
    <AvisoDeFalha
      titulo={t.erro.titulo}
      texto={t.erro.apoio}
      rotuloDoBotao={t.erro.tentar}
      rotuloDoCodigo={t.erro.codigo}
      digest={error.digest}
      aoTentarDeNovo={retry}
    />
  );
}
