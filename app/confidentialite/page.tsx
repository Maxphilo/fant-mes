import { ENTREPRISE as E } from "@/lib/entreprise";
import { PageLegale, H } from "../components/PageLegale";

export const metadata = { title: "Politique de confidentialité — Fantômes" };

export default function Page() {
  return (
    <PageLegale titre="Politique de confidentialité">
      <H>Qui est responsable de tes données</H>
      <p>
        {E.nom}, {E.statut}, SIRET {E.siret}. Contact :{" "}
        <a className="underline" href={`mailto:${E.email}`}>{E.email}</a>.
      </p>

      <H>Les données que nous traitons</H>
      <p>
        Ton adresse e-mail, les informations de paiement (traitées par Stripe,
        nous ne voyons pas ton numéro de carte) et le relevé bancaire que tu
        nous envoies par e-mail. Nous te recommandons de masquer ton IBAN et ton
        solde avant l’envoi : seules les lignes de transactions nous servent.
      </p>
      <p>
        Pour repérer les prélèvements réguliers, nous utilisons un outil
        d’intelligence artificielle (Claude, édité par Anthropic) auquel
        nous soumettons les lignes de transactions. Aucune décision à ton
        sujet n’est prise automatiquement : nous relisons chaque audit avant de
        te l’envoyer.
      </p>

      <H>Pourquoi</H>
      <p>
        Pour te livrer ton audit et gérer ton paiement (exécution du contrat),
        et pour respecter nos obligations comptables.
      </p>

      <H>Combien de temps</H>
      <p>
        Ton relevé est utilisé uniquement pour ton audit, puis supprimé dans les
        7 jours suivant la livraison, et la conversation d’analyse correspondante
        est supprimée en même temps. L’éditeur de l’outil d’IA peut conserver
        temporairement les données supprimées, selon sa propre politique. Les
        données de facturation sont conservées
        10 ans, comme la loi l’impose.
      </p>

      <H>Qui y accède</H>
      <p>
        Stripe (paiement), Vercel (hébergement du site), Google (messagerie
        Gmail, par laquelle transite ton relevé) et Anthropic (outil d’IA
        d’analyse). Nous avons désactivé l’utilisation de nos conversations
        pour l’entraînement des modèles. Ces prestataires peuvent
        traiter des données hors de l’Union européenne, dans le cadre de
        garanties prévues par le RGPD. Nous ne vendons jamais tes données.
      </p>

      <H>Tes droits</H>
      <p>
        Tu peux demander l’accès, la rectification, l’effacement ou la
        limitation de tes données en écrivant à {E.email}. Tu peux aussi
        déposer une réclamation auprès de la CNIL (cnil.fr).
      </p>

      <H>Cookies</H>
      <p>
        Ce site mesure sa fréquentation (pages vues, pays, type d’appareil)
        avec Vercel Web Analytics, sans cookie et sans te suivre d’un site à
        l’autre. Il n’utilise aucun cookie publicitaire. La page de paiement Stripe
        peut déposer ses propres cookies, nécessaires au paiement sécurisé.
      </p>

      <p className="text-sm text-encre/70">Dernière mise à jour : {E.maj}.</p>
    </PageLegale>
  );
}
