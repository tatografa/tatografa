import { redirect } from "next/navigation";

import { exigirPerfil } from "@/lib/auth/session";

/** "Perfil" é o perfil público da própria pessoa: é assim que os outros a veem. */
export default async function MeuPerfil() {
  const eu = await exigirPerfil();
  redirect(`/app/u/${eu.usuario}`);
}
