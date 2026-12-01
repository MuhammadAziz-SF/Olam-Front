const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const figma = JSON.parse(fs.readFileSync(path.join(root, 'figma_full.json'), 'utf8'));
const desktopPage = figma.document.children.find((page) => page.name === '01 Desktop');
const designNames = [
  'Homepage', 'About', 'Services', 'Doctors', 'Contacts', 'Service Detail', 'Doctor Detail',
  'Responsive / Tablet / Homepage', 'Responsive / Tablet / About',
  'Responsive / Tablet / Services', 'Responsive / Tablet / Doctors',
  'Responsive / Tablet / Contacts', 'Responsive / Tablet / Service Detail',
  'Responsive / Tablet / Doctor Detail — RU', 'Responsive / Mobile / Homepage',
  'Responsive / Mobile / About', 'Responsive / Mobile / Services',
  'Responsive / Mobile / Doctors', 'Responsive / Mobile / Contacts',
  'Responsive / Mobile / Service Detail', 'Responsive / Mobile / Doctor Detail — RU',
];
const designs = desktopPage.children.filter((node) => designNames.includes(node.name));
const imageRefs = new Map();
const colorCounts = new Map();
const textExamples = new Map();
const cornerRadii = new Map();
const spacing = new Map();
const effectExamples = new Map();

function size(node) {
  return {
    width: Math.round(node.absoluteBoundingBox?.width ?? 0),
    height: Math.round(node.absoluteBoundingBox?.height ?? 0),
  };
}

function hex(color) {
  return `#${[color.r, color.g, color.b]
    .map((channel) => Math.round(channel * 255).toString(16).padStart(2, '0'))
    .join('')}`.toUpperCase();
}

function visit(node, names) {
  const nextNames = [...names, node.name];
  if (typeof node.cornerRadius === 'number') {
    cornerRadii.set(node.cornerRadius, (cornerRadii.get(node.cornerRadius) ?? 0) + 1);
  }
  if (typeof node.itemSpacing === 'number') {
    spacing.set(node.itemSpacing, (spacing.get(node.itemSpacing) ?? 0) + 1);
  }
  if (node.styles?.effect && !effectExamples.has(node.styles.effect)) {
    effectExamples.set(node.styles.effect, node.effects ?? []);
  }
  if (node.styles?.text && !textExamples.has(node.styles.text)) {
    textExamples.set(node.styles.text, node.style);
  }
  for (const paint of [...(node.fills ?? []), ...(node.strokes ?? [])]) {
    if (paint.visible !== false && paint.type === 'SOLID' && paint.color) {
      const color = hex(paint.color);
      colorCounts.set(color, (colorCounts.get(color) ?? 0) + 1);
    }
    if (paint.imageRef) {
      if (!imageRefs.has(paint.imageRef)) imageRefs.set(paint.imageRef, []);
      imageRefs.get(paint.imageRef).push({
        nodeId: node.id,
        path: nextNames.join(' / '),
        ...size(node),
        scaleMode: paint.scaleMode ?? null,
        visible: paint.visible !== false,
      });
    }
  }
  for (const child of node.children ?? []) visit(child, nextNames);
}

visit(figma.document, []);

const styles = Object.entries(figma.styles ?? {})
  .filter(([, style]) => style.styleType === 'TEXT')
  .map(([id, style]) => {
    const example = textExamples.get(id) ?? {};
    return {
      name: style.name,
      fontFamily: example.fontFamily ?? null,
      fontWeight: example.fontWeight ?? null,
      fontSize: example.fontSize ?? null,
      lineHeight: Math.round(example.lineHeightPx ?? 0),
      letterSpacing: example.letterSpacing ?? 0,
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

const manifest = {
  figmaFile: figma.name,
  lastModified: figma.lastModified,
  note: 'Figma imageRef values identify image fills; the JSON does not contain image bytes or source pixel dimensions.',
  frames: designs.map((frame) => ({
    name: frame.name,
    ...size(frame),
    sections: (frame.children ?? []).map((section) => ({ name: section.name, ...size(section) })),
  })),
  textStyles: styles,
  colors: [...colorCounts]
    .sort((a, b) => b[1] - a[1])
    .map(([hex, uses]) => ({ hex, uses })),
  cornerRadii: [...cornerRadii].sort((a, b) => b[1] - a[1]).map(([px, uses]) => ({ px, uses })),
  itemSpacing: [...spacing].sort((a, b) => b[1] - a[1]).map(([px, uses]) => ({ px, uses })),
  effects: Object.entries(figma.styles ?? {})
    .filter(([, style]) => style.styleType === 'EFFECT')
    .map(([id, style]) => ({ name: style.name, effects: effectExamples.get(id) ?? [] })),
  images: [...imageRefs].map(([imageRef, usages]) => ({ imageRef, usages })),
};

const outDir = path.join(root, 'docs');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'figma-design-manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);

const lines = [
  '# Figma design audit',
  '',
  `Source: \`figma_full.json\` (${figma.name}, last modified ${figma.lastModified}).`,
  '',
  '## Frame sizes',
  '',
  '| Frame | Width | Height |',
  '| --- | ---: | ---: |',
  ...manifest.frames.map((frame) => `| ${frame.name} | ${frame.width}px | ${frame.height}px |`),
  '',
  '## Main colors',
  '',
  '| Hex | Uses in Figma |',
  '| --- | ---: |',
  ...manifest.colors.slice(0, 20).map((color) => `| ${color.hex} | ${color.uses} |`),
  '',
  '## Text styles',
  '',
  '| Style | Font | Weight | Size | Line height | Letter spacing |',
  '| --- | --- | ---: | ---: | ---: | ---: |',
  ...styles.map((style) => `| ${style.name} | ${style.fontFamily ?? '—'} | ${style.fontWeight ?? '—'} | ${style.fontSize ?? '—'}px | ${style.lineHeight}px | ${style.letterSpacing}px |`),
  '',
  '## Spacing, corners, and shadows',
  '',
  `Common auto-layout gaps: ${manifest.itemSpacing.slice(0, 12).map((item) => `${item.px}px (${item.uses})`).join(', ')}.`,
  '',
  `Common corner radii: ${manifest.cornerRadii.slice(0, 12).map((item) => `${item.px}px (${item.uses})`).join(', ')}.`,
  '',
  `Effect styles: ${manifest.effects.map((effect) => effect.name).join(', ')}. Full effect properties are in the JSON manifest.`,
  '',
  '## Images',
  '',
  `${manifest.images.length} distinct image fill references. Their usage nodes, rendered dimensions, and scale modes are in [figma-design-manifest.json](./figma-design-manifest.json). These are rendered sizes in the design, not source pixel sizes.`,
  '',
  'The JSON has image identifiers but no image bytes. Export the assets from Figma or provide an accessible Figma link to use the original images in the site.',
  '',
  '## Current frontend gaps',
  '',
  '- Several page sections use gray placeholders where the design shows photography or illustrated icons.',
  '- The Figma text styles use Google Sans; no matching font file is included in the repository.',
  '- The legacy Tailwind palette differs from the primary colors in the Figma file.',
  '- Desktop, tablet, and mobile have distinct section layouts; dimensions above are frame references, not fixed CSS heights.',
  '',
];
fs.writeFileSync(path.join(outDir, 'figma-design-audit.md'), `${lines.join('\n')}\n`);
console.log(`Wrote ${manifest.frames.length} frames, ${styles.length} text styles, ${manifest.colors.length} colors, and ${manifest.images.length} image references.`);
