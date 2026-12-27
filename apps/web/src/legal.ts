import type { Locale } from "@/i18n-config";

// Paragraphs accept **bold** and [label](url).
export type LegalDoc = {
  title: string;
  description: string;
  updated: string;
  back: string;
  sections: [heading: string, body: string][];
};

const email = "[contact@viincnt.com](mailto:contact@viincnt.com)";

export const privacy: Record<Locale, LegalDoc> = {
  en: {
    title: "Privacy Policy",
    description: "Privacy policy for viincnt.com. No tracking, no data collection.",
    updated: "Last updated: December 27, 2026",
    back: "Back",
    sections: [
      [
        "Overview",
        "This site — **viincnt.com** — is a personal portfolio and contact page. It uses privacy-friendly, cookieless analytics and does not collect or store any personally identifiable information.",
      ],
      [
        "Analytics",
        "This site uses [Vercel Analytics](https://vercel.com/analytics), a privacy-friendly analytics tool. It collects aggregated, anonymised data — page views, referrer, country, and device type. No cookies are set, no personal data is stored, and no cross-site tracking occurs. For more details, see [Vercel's Analytics Privacy Policy](https://vercel.com/docs/analytics/privacy-policy).",
      ],
      [
        "Search Console",
        "The site owner uses [Google Search Console](https://search.google.com/search-console/about) to see how viincnt.com appears in Google Search (queries, impressions, clicks and indexing status). Ownership is verified through a DNS record, so no script, cookie or tracker is added to this site. The data comes from Google Search, not from your visit to this site.",
      ],
      [
        "External links",
        "This site links to external platforms (GitHub, Instagram, etc.). Once you leave viincnt.com, their own privacy policies apply. We have no control over and assume no responsibility for the content or practices of those sites.",
      ],
      [
        "Email contact",
        "If you reach out via the email address listed on this site, your message is handled in full confidentiality and will not be shared with any third party.",
      ],
      [
        "Hosting",
        "This site is hosted on **Vercel**. Vercel may collect standard server logs (IP address, browser type, referrer) for infrastructure and security purposes, as described in their [Privacy Policy](https://vercel.com/legal/privacy-policy).",
      ],
      ["Contact", `Questions? Email ${email}.`],
    ],
  },
  pt: {
    title: "Política de Privacidade",
    description: "Política de privacidade do viincnt.com. Sem rastreamento, sem coleta de dados.",
    updated: "Última atualização: 27 de dezembro de 2026",
    back: "Voltar",
    sections: [
      [
        "Visão geral",
        "Este site — **viincnt.com** — é um portfólio pessoal e uma página de contato. Ele usa uma ferramenta de análise sem cookies, que respeita a privacidade, e não coleta nem armazena informações que identifiquem você.",
      ],
      [
        "Análise de acessos",
        "Este site usa o [Vercel Analytics](https://vercel.com/analytics), uma ferramenta de análise que respeita a privacidade. Ela coleta dados agregados e anonimizados: páginas vistas, origem do acesso, país e tipo de dispositivo. Nenhum cookie é criado, nenhum dado pessoal é armazenado e não há rastreamento entre sites. Saiba mais na [política de privacidade do Vercel Analytics](https://vercel.com/docs/analytics/privacy-policy).",
      ],
      [
        "Search Console",
        "O dono do site usa o [Google Search Console](https://search.google.com/search-console/about) para ver como o viincnt.com aparece na Busca do Google (pesquisas, impressões, cliques e status de indexação). A propriedade é verificada por um registro DNS, então nenhum script, cookie ou rastreador é adicionado ao site. Os dados vêm da Busca do Google, não da sua visita.",
      ],
      [
        "Links externos",
        "Este site tem links para plataformas externas (GitHub, Instagram etc.). Ao sair do viincnt.com, valem as políticas de privacidade delas. Não temos controle sobre o conteúdo ou as práticas desses sites nem assumimos responsabilidade por eles.",
      ],
      [
        "Contato por e-mail",
        "Se você escrever para o e-mail informado neste site, sua mensagem será tratada com total confidencialidade e não será compartilhada com terceiros.",
      ],
      [
        "Hospedagem",
        "Este site é hospedado na **Vercel**. A Vercel pode coletar registros padrão de servidor (endereço IP, tipo de navegador, origem do acesso) para fins de infraestrutura e segurança, conforme a [política de privacidade](https://vercel.com/legal/privacy-policy) dela.",
      ],
      ["Contato", `Dúvidas? Escreva para ${email}.`],
    ],
  },
  fr: {
    title: "Politique de confidentialité",
    description:
      "Politique de confidentialité de viincnt.com. Aucun pistage, aucune collecte de données.",
    updated: "Dernière mise à jour : 27 décembre 2026",
    back: "Retour",
    sections: [
      [
        "Vue d’ensemble",
        "Ce site — **viincnt.com** — est un portfolio personnel et une page de contact. Il utilise une mesure d’audience sans cookies, respectueuse de la vie privée, et ne collecte ni ne conserve aucune information permettant de vous identifier.",
      ],
      [
        "Mesure d’audience",
        "Ce site utilise [Vercel Analytics](https://vercel.com/analytics), un outil de mesure d’audience respectueux de la vie privée. Il collecte des données agrégées et anonymisées : pages vues, provenance, pays et type d’appareil. Aucun cookie n’est déposé, aucune donnée personnelle n’est conservée et il n’y a aucun suivi d’un site à l’autre. Pour en savoir plus, consultez la [politique de confidentialité de Vercel Analytics](https://vercel.com/docs/analytics/privacy-policy).",
      ],
      [
        "Search Console",
        "Le propriétaire du site utilise [Google Search Console](https://search.google.com/search-console/about) pour voir comment viincnt.com apparaît dans la recherche Google (requêtes, impressions, clics et état d’indexation). La propriété est vérifiée par un enregistrement DNS : aucun script, cookie ou traceur n’est ajouté au site. Les données proviennent de la recherche Google, pas de votre visite.",
      ],
      [
        "Liens externes",
        "Ce site renvoie vers des plateformes externes (GitHub, Instagram, etc.). Une fois que vous quittez viincnt.com, leurs propres politiques de confidentialité s’appliquent. Nous n’avons aucun contrôle sur le contenu ou les pratiques de ces sites et déclinons toute responsabilité à leur égard.",
      ],
      [
        "Contact par e-mail",
        "Si vous écrivez à l’adresse e-mail indiquée sur ce site, votre message est traité en toute confidentialité et n’est communiqué à aucun tiers.",
      ],
      [
        "Hébergement",
        "Ce site est hébergé par **Vercel**. Vercel peut collecter des journaux serveur standard (adresse IP, type de navigateur, provenance) à des fins d’infrastructure et de sécurité, comme l’explique sa [politique de confidentialité](https://vercel.com/legal/privacy-policy).",
      ],
      ["Contact", `Des questions ? Écrivez à ${email}.`],
    ],
  },
};

export const terms: Record<Locale, LegalDoc> = {
  en: {
    title: "Terms of Use",
    description: "Terms of use for viincnt.com.",
    updated: "Last updated: December 27, 2026",
    back: "Back",
    sections: [
      [
        "Use of this site",
        "This site is provided for informational purposes only. By accessing viincnt.com, you agree not to reproduce, duplicate, copy, or redistribute the content without prior written permission.",
      ],
      [
        "Intellectual property",
        "All text, design, and code on this site are the property of Vincent Matthew unless otherwise credited.",
      ],
      [
        "Disclaimer",
        'The information on this site is provided "as is." No warranties of any kind, express or implied, are made regarding accuracy, reliability, or fitness for a particular purpose. We reserve the right to modify or discontinue the site at any time without notice.',
      ],
      [
        "External links",
        "This site contains links to external websites. We have no control over those sites and accept no responsibility for their content, privacy practices, or availability.",
      ],
      ["Contact", `Questions? ${email}.`],
    ],
  },
  pt: {
    title: "Termos de Uso",
    description: "Termos de uso do viincnt.com.",
    updated: "Última atualização: 27 de dezembro de 2026",
    back: "Voltar",
    sections: [
      [
        "Uso do site",
        "Este site tem caráter apenas informativo. Ao acessar o viincnt.com, você concorda em não reproduzir, duplicar, copiar ou redistribuir o conteúdo sem autorização prévia por escrito.",
      ],
      [
        "Propriedade intelectual",
        "Todo o texto, design e código deste site pertencem a Vicente Matheus, salvo indicação em contrário.",
      ],
      [
        "Isenção de responsabilidade",
        "As informações deste site são fornecidas “no estado em que se encontram”. Não há garantias de qualquer tipo, expressas ou implícitas, quanto à exatidão, confiabilidade ou adequação a uma finalidade específica. Reservamo-nos o direito de modificar ou descontinuar o site a qualquer momento, sem aviso.",
      ],
      [
        "Links externos",
        "Este site contém links para sites externos. Não temos controle sobre eles nem nos responsabilizamos por seu conteúdo, práticas de privacidade ou disponibilidade.",
      ],
      ["Contato", `Dúvidas? ${email}.`],
    ],
  },
  fr: {
    title: "Conditions d’utilisation",
    description: "Conditions d’utilisation de viincnt.com.",
    updated: "Dernière mise à jour : 27 décembre 2026",
    back: "Retour",
    sections: [
      [
        "Utilisation du site",
        "Ce site est fourni à titre purement informatif. En accédant à viincnt.com, vous vous engagez à ne pas reproduire, dupliquer, copier ou redistribuer son contenu sans autorisation écrite préalable.",
      ],
      [
        "Propriété intellectuelle",
        "L’ensemble des textes, du design et du code de ce site est la propriété de Vincent Matthew, sauf mention contraire.",
      ],
      [
        "Exclusion de garantie",
        "Les informations de ce site sont fournies « en l’état ». Aucune garantie, expresse ou implicite, n’est donnée quant à leur exactitude, leur fiabilité ou leur adéquation à un usage particulier. Nous nous réservons le droit de modifier ou de fermer le site à tout moment, sans préavis.",
      ],
      [
        "Liens externes",
        "Ce site contient des liens vers des sites externes. Nous n’avons aucun contrôle sur ces sites et déclinons toute responsabilité quant à leur contenu, leurs pratiques en matière de confidentialité ou leur disponibilité.",
      ],
      ["Contact", `Des questions ? ${email}.`],
    ],
  },
};
