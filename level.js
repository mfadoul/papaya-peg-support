'use strict';
// Never decode/render a level here. Only the app validates its bounded payload
// and replays its solution. The fragment is not included in HTTP requests.
// No storage, analytics or fetch.
const copy = {
  en: {
    heading: 'Play a shared level', description: 'Add this player-made level to your Level Lab in Papaya Peg 1.22 or later. You choose whether to add it.',
    ready: 'Ready to open. Papaya Peg checks that the level can be solved before offering to add it.', invalid: 'This level link is incomplete, invalid, or from a newer version. Ask the sender for a new link.',
    open: 'Open in Papaya Peg', store: 'Get Papaya Peg',
    safety: 'Levels come from other players, and their titles aren’t reviewed. Add levels only from people you know. A level is just a puzzle: it can’t do anything to your device.',
    privacy: 'The level stays in this link. This page does not upload the level or player information.', support: 'Support', languageLabel: 'Language'
  },
  es: {
    heading: 'Juega un nivel compartido', description: 'Agrega este nivel creado por un jugador a tu Laboratorio de niveles en Papaya Peg 1.22 o posterior. Tú decides si lo agregas.',
    ready: 'Listo para abrir. Papaya Peg comprueba que el nivel se pueda resolver antes de ofrecerte agregarlo.', invalid: 'Este enlace de nivel está incompleto, no es válido o pertenece a una versión más reciente. Pide al remitente un enlace nuevo.',
    open: 'Abrir en Papaya Peg', store: 'Obtener Papaya Peg',
    safety: 'Los niveles vienen de otros jugadores y sus títulos no se revisan. Agrega niveles solo de personas que conoces. Un nivel es solo un rompecabezas: no puede hacerle nada a tu dispositivo.',
    privacy: 'El nivel permanece en este enlace. Esta página no sube el nivel ni información del jugador.', support: 'Soporte', languageLabel: 'Idioma'
  },
  pt: {
    heading: 'Jogar um nível compartilhado', description: 'Adicione este nível criado por um jogador ao seu Laboratório de Níveis no Papaya Peg 1.22 ou posterior. Você escolhe se quer adicioná-lo.',
    ready: 'Pronto para abrir. O Papaya Peg verifica se o nível pode ser resolvido antes de oferecer a adição.', invalid: 'Este link de nível está incompleto, é inválido ou pertence a uma versão mais recente. Peça um novo link ao remetente.',
    open: 'Abrir no Papaya Peg', store: 'Obter Papaya Peg',
    safety: 'Os níveis vêm de outros jogadores, e os títulos não são revisados. Adicione níveis só de pessoas que você conhece. Um nível é só um quebra-cabeça: ele não pode fazer nada com o seu aparelho.',
    privacy: 'O nível permanece neste link. Esta página não envia o nível nem informações do jogador.', support: 'Suporte', languageLabel: 'Idioma'
  }
};
const fragment = location.hash.slice(1);
// The data comes in short dot-separated chunks (Papaya Peg 1.22), which
// Messages links in full; the app checks everything else.
const valid = fragment.length <= 8195 && /^v1(\.[A-Za-z0-9_-]+)+$/.test(fragment);
const open = document.getElementById('open');
if (valid) {
  open.href = 'papayapeg://level?v=1&data=' + fragment.slice(3);
  open.hidden = false;
}
const selector = document.getElementById('language');
function render(language) {
  const selected = copy[language] ? language : 'en';
  const words = copy[selected];
  document.documentElement.lang = selected === 'pt' ? 'pt-BR' : selected;
  selector.value = selected;
  for (const id of ['heading', 'description', 'open', 'store', 'safety', 'privacy', 'support', 'languageLabel']) {
    document.getElementById(id).textContent = words[id];
  }
  document.getElementById('status').textContent = words[valid ? 'ready' : 'invalid'];
  document.title = 'Papaya Peg — ' + words.heading;
}
render((navigator.language || 'en').slice(0, 2));
selector.addEventListener('change', () => render(selector.value));
