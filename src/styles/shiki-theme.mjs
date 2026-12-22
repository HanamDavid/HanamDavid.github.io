/**
 * "Atelier" syntax theme. Every color is a CSS variable defined in global.css,
 * so a single build-time highlight follows both the dark and light modes.
 */
const v = (name) => `var(--code-${name})`;

export const atelierTheme = {
  name: 'atelier',
  type: 'dark',
  colors: {
    'editor.foreground': v('fg'),
    'editor.background': 'transparent',
  },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: v('comment'), fontStyle: 'italic' } },
    {
      scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.control', 'keyword.operator.new', 'keyword.operator.expression'],
      settings: { foreground: v('keyword') },
    },
    { scope: ['string', 'string.quoted', 'string.template', 'punctuation.definition.string'], settings: { foreground: v('string') } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call', 'variable.function'], settings: { foreground: v('function') } },
    {
      scope: ['entity.name.type', 'entity.name.class', 'support.type', 'support.class', 'entity.other.inherited-class', 'entity.name.type.interface'],
      settings: { foreground: v('type') },
    },
    {
      scope: ['constant', 'constant.numeric', 'constant.language', 'support.constant', 'variable.other.constant', 'entity.name.tag'],
      settings: { foreground: v('constant') },
    },
    { scope: ['punctuation', 'meta.brace', 'keyword.operator'], settings: { foreground: v('punctuation') } },
    { scope: ['variable', 'variable.parameter', 'meta.definition.variable'], settings: { foreground: v('fg') } },
  ],
};
