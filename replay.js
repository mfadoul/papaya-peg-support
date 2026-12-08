'use strict';
// Never decode/render a replay here. Only the app validates its bounded payload.
// The fragment is not included in HTTP requests. No storage, analytics or fetch.
const copy = {
  en: {
    heading: 'Watch a shared replay', description: 'Open this read-only replay in Papaya Peg 1.18 or later. Watching does not change your progress or scores.',
    compactDescription: 'Open this read-only replay in Papaya Peg 1.22 or later. Watching does not change your progress or scores.',
    ready: 'Ready to open. Daily links open once that day’s challenge ends; other challenge links open after their competition period ends. Older Daily links need Papaya Peg 1.20 or later.', invalid: 'This replay link is incomplete, invalid, or from a newer version. Ask the sender for a new link.',
    open: 'Open in Papaya Peg', store: 'Get Papaya Peg', privacy: 'The replay stays in this link. This page does not upload moves or player information.', support: 'Support', languageLabel: 'Language'
  },
  es: {
    heading: 'Ver una repetición compartida', description: 'Abre esta repetición de solo lectura en Papaya Peg 1.18 o posterior. Verla no cambia tu progreso ni tus puntuaciones.',
    compactDescription: 'Abre esta repetición de solo lectura en Papaya Peg 1.22 o posterior. Verla no cambia tu progreso ni tus puntuaciones.',
    ready: 'Lista para abrir. Los enlaces diarios se abren cuando termina el desafío de ese día; los demás enlaces de desafíos se abren cuando termina su período de competencia. Los enlaces diarios más antiguos requieren Papaya Peg 1.20 o posterior.', invalid: 'Este enlace está incompleto, no es válido o pertenece a una versión más reciente. Pide al remitente un enlace nuevo.',
    open: 'Abrir en Papaya Peg', store: 'Obtener Papaya Peg', privacy: 'La repetición permanece en este enlace. Esta página no sube movimientos ni información del jugador.', support: 'Soporte', languageLabel: 'Idioma'
  },
  pt: {
    heading: 'Assistir a um replay compartilhado', description: 'Abra este replay somente para leitura no Papaya Peg 1.18 ou posterior. Assistir não altera seu progresso nem suas pontuações.',
    compactDescription: 'Abra este replay somente para leitura no Papaya Peg 1.22 ou posterior. Assistir não altera seu progresso nem suas pontuações.',
    ready: 'Pronto para abrir. Links diários abrem quando o desafio daquele dia termina; outros links de desafios abrem após o término do período de competição. Links diários mais antigos precisam do Papaya Peg 1.20 ou posterior.', invalid: 'Este link está incompleto, é inválido ou pertence a uma versão mais recente. Peça um novo link ao remetente.',
    open: 'Abrir no Papaya Peg', store: 'Obter Papaya Peg', privacy: 'O replay permanece neste link. Esta página não envia jogadas nem informações do jogador.', support: 'Suporte', languageLabel: 'Idioma'
  }
};
const fragment = location.hash.slice(1);
// Long replays come compressed in short dot-separated chunks (Papaya Peg
// 1.22), which Messages links in full; short ones keep the 1.18 form.
const valid = fragment.length <= 8195 && /^v1(\.[A-Za-z0-9_-]+)+$/.test(fragment);
const compact = valid && fragment.indexOf('.', 3) !== -1;
const open = document.getElementById('open');
if (valid) {
  open.href = 'papayapeg://replay?v=1&data=' + fragment.slice(3);
  open.hidden = false;
}
const selector = document.getElementById('language');
function render(language) {
  const selected = copy[language] ? language : 'en';
  const words = copy[selected];
  document.documentElement.lang = selected === 'pt' ? 'pt-BR' : selected;
  selector.value = selected;
  for (const id of ['heading', 'description', 'open', 'store', 'privacy', 'support', 'languageLabel']) {
    document.getElementById(id).textContent = words[id];
  }
  if (compact) document.getElementById('description').textContent = words.compactDescription;
  document.getElementById('status').textContent = words[valid ? 'ready' : 'invalid'];
  document.title = 'Papaya Peg — ' + words.heading;
}
render((navigator.language || 'en').slice(0, 2));
selector.addEventListener('change', () => render(selector.value));
