/*
  Films « catalogue plasturgie » de SIPPEC (kakemonos verticaux 2160 × 3840, transmis le 21/12/2026),
  réduits en 720 × 1280 pour le site : public/media/tubes/kakemono/{clé}.mp4 et son affiche .jpg.
  Le film « 3× certifiée » (P08) n'est pas repris : il annonce ISO 14001 et ISO 45001, à confirmer (A-CONFIRMER.md).
*/
export type Kakemono = { src: string; poster: string; duree: string }

const k = (cle: string, duree: string): Kakemono => ({ src: `/media/tubes/kakemono/${cle}.mp4`, poster: `/media/tubes/kakemono/${cle}.jpg`, duree })

/** Par fiche produit */
export const KAKEMONOS: Record<string, Kakemono> = {
  'pvc-u-assainissement': k('pvc-u-assainissement', '0:57'),
  'pvc-u-evacuation': k('pvc-u-evacuation', '0:54'),
  pehd: k('pehd', '0:59'),
  'pvc-u-pression': k('pvc-u-pression', '0:46'),
  'tube-crepine-forage': k('tube-crepine-forage', '0:54'),
  // Un seul film « ROTO SIPPEC, cuves et fosses » pour les deux fiches
  'roto-cuve': k('roto', '0:38'),
  'roto-fs': k('roto', '0:38'),
}
