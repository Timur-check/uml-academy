/* ============================================================
   UML Академия — набор линейных SVG-иконок
   Единый стиль: 24x24, stroke=currentColor, скруглённые линии
   Использование: umlIcon('имя') -> строка <svg>
   ============================================================ */

window.UML_ICONS = {
  /* --- иконки глав --- */
  compass: '<circle cx="12" cy="12" r="8.6"/><polygon points="15,9 12.9,12.9 9,15 11.1,11.1"/>',
  classes: '<rect x="5" y="4" width="14" height="16" rx="1.6"/><line x1="5" y1="9.2" x2="19" y2="9.2"/><line x1="5" y1="14.4" x2="19" y2="14.4"/>',
  user: '<circle cx="12" cy="8" r="3.4"/><path d="M5.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/>',
  flow: '<circle cx="12" cy="5.2" r="2.1"/><circle cx="6" cy="18.8" r="2.1"/><circle cx="18" cy="18.8" r="2.1"/><path d="M10.8 7.1L6.9 16.8M13.2 7.1l3.9 9.7"/>',
  sequence: '<path d="M6 4.5v15" stroke-dasharray="2.6 2.6"/><path d="M18 4.5v15" stroke-dasharray="2.6 2.6"/><path d="M6 9.5h9.4"/><path d="M13.2 7.3l3 2.2-3 2.2"/>',
  state: '<circle cx="3.4" cy="12" r="1.3" fill="currentColor" stroke="none"/><rect x="6.4" y="7.4" width="9.2" height="9.2" rx="4.6"/><path d="M15.6 12h3"/><path d="M17 9.9l2 2.1-2 2.1"/><circle cx="21.2" cy="12" r="1.3"/>',
  components: '<rect x="7.5" y="5" width="12.5" height="14" rx="1.6"/><path d="M4.5 8.7h3M4.5 12.2h3"/><circle cx="17.6" cy="15.7" r="1.6"/>',
  sliders: '<path d="M4 7.2h16M4 16.8h16"/><circle cx="9.3" cy="7.2" r="2.1"/><circle cx="15" cy="16.8" r="2.1"/>',
  award: '<circle cx="12" cy="9" r="5.2"/><path d="M9.2 13.4L7.6 20.6l4.4-2.4 4.4 2.4-1.6-7.2"/>',

  /* --- каллауты --- */
  bulb: '<path d="M12 3a6 6 0 0 0-3.4 10.9c.8.6 1 1.3 1 2.1h4.8c0-.8.2-1.5 1-2.1A6 6 0 0 0 12 3z"/><path d="M9.6 18.9h4.8M10.6 21h2.8"/>',
  warn: '<path d="M12 4.2L21 19.4H3z"/><path d="M12 10.2v4"/><circle cx="12" cy="16.6" r=".6" fill="currentColor" stroke="none"/>',
  rocket: '<path d="M12 3.2c2.9 1.6 4.6 4.9 4.6 8.6l-2.2 2.3H9.6L7.4 11.8c0-3.7 1.7-7 4.6-8.6z"/><circle cx="12" cy="9" r="1.5"/><path d="M9.6 14.1L7.9 17.9l2.6-1M14.4 14.1l1.7 3.8-2.6-1M11 16.9l1 1.9 1-1.9"/>',
  info: '<circle cx="12" cy="12" r="8.6"/><path d="M12 11.2v4.6"/><circle cx="12" cy="8.2" r=".6" fill="currentColor" stroke="none"/>',

  /* --- служебные --- */
  quiz: '<rect x="5" y="4.4" width="14" height="16.6" rx="2"/><rect x="9" y="2.6" width="6" height="3.4" rx="1.2"/><path d="M9 13.4l2.2 2.2 4-4.4"/>',
  grad: '<path d="M3.4 9.6L12 5.2l8.6 4.4L12 14z"/><path d="M7.2 11.8v3.6c0 1.6 2.2 2.9 4.8 2.9s4.8-1.3 4.8-2.9v-3.6"/><path d="M20.2 10.4v4.4"/>',
  spark: '<path d="M12 3.4l1.7 5 5 1.7-5 1.7-1.7 5-1.7-5-5-1.7 5-1.7z"/>',
  code: '<path d="M9 8.4L5.4 12 9 15.6M15 8.4L18.6 12 15 15.6"/>',
  git: '<circle cx="6.4" cy="6.4" r="2.1"/><circle cx="6.4" cy="17.6" r="2.1"/><circle cx="17.6" cy="17.6" r="2.1"/><path d="M6.4 8.5v7M8.5 17.6h7"/>',
  cursor: '<path d="M6.5 4.5l11.8 6.6-5 1.4 2.6 5.6-2.3 1-2.5-5.7-4.6 3.2z" fill="currentColor" stroke="none"/>',
  brush: '<path d="M4.4 19.6l1-3.6L15.8 5.6l2.6 2.6L8 18.6z"/><path d="M14.6 6.8l2.6 2.6"/>',
  star: '<polygon points="12,3.8 14.5,9 20.2,9.6 15.9,13.5 17.1,19.2 12,16.3 6.9,19.2 8.1,13.5 3.8,9.6 9.5,9"/>',
  building: '<rect x="5" y="4" width="14" height="17" rx="1"/><path d="M9 8h2M13 8h2M9 11.6h2M13 11.6h2M9 15.2h2M13 15.2h2"/><path d="M10 21v-2.6h4V21"/>',
  chat: '<path d="M4.4 6.4a2.2 2.2 0 0 1 2.2-2.2h10.8a2.2 2.2 0 0 1 2.2 2.2v7.2a2.2 2.2 0 0 1-2.2 2.2H9.4l-5 3.8z"/>',
  layers: '<path d="M12 4l8.6 4.8L12 13.6 3.4 8.8z"/><path d="M3.4 13.2L12 18l8.6-4.8"/>',
  book: '<path d="M5 5.2A2.2 2.2 0 0 1 7.2 3h11.8v15H7.2A2.2 2.2 0 0 0 5 20.2z"/><path d="M5 20.2A2.2 2.2 0 0 1 7.2 18h11.8"/>',
  search: '<circle cx="11" cy="11" r="6.2"/><path d="M15.6 15.6L20 20"/>',
  chart: '<path d="M4.5 20h15"/><path d="M8 16.4v-4M12 13V7.4M16 16.4v-6.6"/>',
  bolt: '<polygon points="13.2,3.4 5.4,13.4 11,13.4 10.2,20.6 18.6,10.4 12.6,10.4"/>',
  lanes: '<rect x="4" y="4" width="16" height="16" rx="1.6"/><path d="M9.3 4v16M14.6 4v16"/>',
  shield: '<path d="M12 3.4l7.4 2.8v5.6c0 4.4-3.2 7.4-7.4 8.8-4.2-1.4-7.4-4.4-7.4-8.8V6.2z"/>',
  clock: '<circle cx="12" cy="12" r="8.6"/><path d="M12 7.2V12l3.4 2"/>',
  mail: '<rect x="4" y="6" width="16" height="12.4" rx="2"/><path d="M4.8 7.6L12 12.8l7.2-5.2"/>',
  box: '<path d="M12 3.2l7.8 4.4v8.8L12 20.8l-7.8-4.4V7.6z"/><path d="M4.2 7.6l7.8 4.4 7.8-4.4M12 12v8.8"/>',
  question: '<circle cx="12" cy="12" r="8.6"/><path d="M9.6 9.6a2.4 2.4 0 1 1 3.4 2.2c-.8.4-1 1-1 1.6"/><circle cx="12" cy="16.6" r=".6" fill="currentColor" stroke="none"/>',
  repeat: '<path d="M16.8 3.4l2.8 2.8-2.8 2.8"/><path d="M19.6 6.2H8.4A3.9 3.9 0 0 0 4.5 10v1.2"/><path d="M7.2 20.6l-2.8-2.8 2.8-2.8"/><path d="M4.4 17.8h11.2a3.9 3.9 0 0 0 3.9-3.8v-1.2"/>',
  parallel: '<path d="M7.4 5v14M16.6 5v14M7.4 12h6.8"/><path d="M12.6 10.2l1.6 1.8-1.6 1.8"/>',
  stop: '<path d="M8.2 4.4h7.6l3.8 3.8v7.6l-3.8 3.8H8.2l-3.8-3.8V8.2z"/><path d="M12 9.4v4.2"/><circle cx="12" cy="16.2" r=".6" fill="currentColor" stroke="none"/>',
  file: '<path d="M6 3.4h8l4.4 4.4v12.8H6z"/><path d="M13.8 3.4v4.6h4.6"/>',
  image: '<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M5 17l4.6-4.6 2.9 2.9 2.4-2.4L19.4 16"/>',
  map: '<path d="M9 4.4L4.4 6v13.6L9 18l6 1.6 4.6-1.6V4.4L15 6z"/><path d="M9 4.4V18M15 6v13.6"/>',
  diamond: '<polygon points="12,4.4 19.6,12 12,19.6 4.4,12"/>',
  eye: '<path d="M3 12s3.4-6.2 9-6.2S21 12 21 12s-3.4 6.2-9 6.2S3 12 3 12z"/><circle cx="12" cy="12" r="2.9"/>',
  nodes: '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><circle cx="12" cy="12" r="2"/><path d="M7.6 7.6l2.8 2.8M16.4 7.6l-2.8 2.8M7.6 16.4l2.8-2.8M16.4 16.4l-2.8-2.8"/>'
};

window.umlIcon = function (name) {
  var d = window.UML_ICONS[name] || window.UML_ICONS.spark;
  return '<svg class="ic-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"' +
    ' stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
};
