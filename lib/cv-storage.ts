import type { SupabaseClient } from "@supabase/supabase-js"

/**
 * Stockage des CV de la vitrine Québec : espace PRIVÉ, lien temporaire envoyé
 * à l'équipe. La vitrine Afrique garde ses espaces et ses adresses actuels.
 *
 * À créer une fois dans le projet Supabase du Québec, « Public bucket » décoché.
 */
export const PRIVATE_CV_BUCKET = "cv-candidatures-prive"

const LINK_DAYS = 7
export const PRIVATE_CV_NOTE = `Lien confidentiel, valable ${LINK_DAYS} jours. Ensuite, ouvrir le fichier dans Supabase (Storage, ${PRIVATE_CV_BUCKET}).`

/** Refuse l'envoi plutôt que de déposer un CV dans un espace absent ou public. */
export async function assertPrivateCvBucket(supabaseAdmin: SupabaseClient): Promise<void> {
    const { data, error } = await supabaseAdmin.storage.getBucket(PRIVATE_CV_BUCKET)
    if (error || !data || data.public !== false) {
        console.error(`[cv-storage] L'espace « ${PRIVATE_CV_BUCKET} » doit exister et être privé.`, error ?? "")
        throw new Error("La candidature ne peut pas être reçue pour le moment.")
    }
}

/** Lien temporaire, ou `undefined` : la candidature reste valable même si la signature échoue. */
export async function signCvLink(supabaseAdmin: SupabaseClient, path: string): Promise<string | undefined> {
    const { data, error } = await supabaseAdmin.storage
        .from(PRIVATE_CV_BUCKET)
        .createSignedUrl(path, LINK_DAYS * 24 * 60 * 60, { download: true })
    if (error) console.error("[cv-storage] Lien temporaire non créé:", error)
    return data?.signedUrl
}
