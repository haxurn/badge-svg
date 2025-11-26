import { useEffect, useMemo, useState } from 'react';

const templates = [
  { file: '/badges/templates/neon-hex.svg', name: 'Neon Hex', colors: { COLOR_PRIMARY: '#00f0ff', COLOR_GLOW: '#ff00c8' } },
  { file: '/badges/templates/cyber-shield.svg', name: 'Cyber Shield', colors: { COLOR_PRIMARY: '#00e6ff', COLOR_GLOW: '#ff00b8' } },
  { file: '/badges/templates/hacker-green-circle.svg', name: 'Hacker Green', colors: { COLOR_PRIMARY: '#00ff66', COLOR_GLOW: '#00ff66' } },
  { file: '/badges/templates/purple-pentagon.svg', name: 'Purple Pentagon', colors: { COLOR_PRIMARY: '#8a2be2', COLOR_GLOW: '#c66cff' } },
  { file: '/badges/templates/matrix-triangle.svg', name: 'Matrix Triangle', colors: { COLOR_PRIMARY: '#00ff4c', COLOR_GLOW: '#00ff4c' } },
  { file: '/badges/templates/terminal-winged.svg', name: 'Terminal Winged', colors: { COLOR_PRIMARY: '#00ff99', COLOR_GLOW: '#00ff99' } },
  { file: '/badges/templates/chrome-crystal.svg', name: 'Chrome Crystal', colors: { COLOR_PRIMARY: '#bcdcff', COLOR_GLOW: '#9fc8ff' } },
  { file: '/badges/templates/platinum-gear.svg', name: 'Platinum Gear', colors: { COLOR_PRIMARY: '#9bb6c9', COLOR_GLOW: '#cfe6ef' } },
  { file: '/badges/templates/gold-emblem.svg', name: 'Gold Emblem', colors: { COLOR_PRIMARY: '#ffb500', COLOR_GLOW: '#ffd86b' } },
  { file: '/badges/templates/diamond-circuit.svg', name: 'Diamond Circuit', colors: { COLOR_PRIMARY: '#00a3d1', COLOR_GLOW: '#66d6f0' } }
];

function replacePlaceholders(svgText, values) {
  let out = svgText;
  for (const [k, v] of Object.entries(values)) {
    const re = new RegExp('{{\\s*' + k + '\\s*}}', 'g');
    out = out.replace(re, String(v));
  }
  return out;
}

const samplePresets = [
  { id: 'demo1', label: 'Demo Hacker', values: { USERNAME: 'neo', LEVEL: '12', XP: '12,430', RANK: '7', PROGRESS_PERCENT: '82' } },
  { id: 'demo2', label: 'Rookie', values: { USERNAME: 'padawan', LEVEL: '2', XP: '220', RANK: '412', PROGRESS_PERCENT: '18' } },
  { id: 'demo3', label: 'Pro', values: { USERNAME: 'cyberqueen', LEVEL: '25', XP: '98,321', RANK: '3', PROGRESS_PERCENT: '96' } }
];

export default function BadgeDemo() {
  const [rawTemplates, setRawTemplates] = useState([]); // {file, name, raw, colors}

  const [form, setForm] = useState({
    USERNAME: 'demo_user',
    LEVEL: '7',
    XP: '1,234',
    RANK: '42',
    PROGRESS_PERCENT: '73',
    scale: 1
  });

  const [preset, setPreset] = useState('demo1');

  useEffect(() => {
    let mounted = true;
    async function loadAll() {
      const results = [];
      for (const t of templates) {
        try {
          const res = await fetch(t.file);
          const text = await res.text();
          results.push({ file: t.file, name: t.name, raw: text, colors: t.colors });
        } catch (err) {
          results.push({ file: t.file, name: t.name, raw: `<svg><text x="10" y="20">Error loading ${t.file}</text></svg>`, colors: t.colors });
        }
      }
      if (mounted) setRawTemplates(results);
    }
    loadAll();
    return () => { mounted = false; };
  }, []);

  // apply preset when changed
  useEffect(() => {
    const p = samplePresets.find(p => p.id === preset);
    if (p) setForm(f => ({ ...f, ...p.values }));
  }, [preset]);

  const rendered = useMemo(() => {
    if (!rawTemplates.length) return [];
    return rawTemplates.map(t => {
      const values = {
        USERNAME: form.USERNAME,
        LEVEL: form.LEVEL,
        XP: form.XP,
        RANK: form.RANK,
        PROGRESS_PERCENT: form.PROGRESS_PERCENT,
        COLOR_PRIMARY: t.colors.COLOR_PRIMARY || '#00f',
        COLOR_GLOW: t.colors.COLOR_GLOW || '#0ff'
      };
      const svg = replacePlaceholders(t.raw, values);
      return { ...t, svg };
    });
  }, [rawTemplates, form]);

  function updateField(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  }

  return (
    <section className="badge-demo container">
      <header className="badge-demo-header">
        <div>
          <h1>Badge Templates — Live Demo</h1>
          <p className="muted">Preview templates with sample data and adjust scale or presets.</p>
        </div>

        <div className="controls">
          <label>
            Preset
            <select value={preset} onChange={e => setPreset(e.target.value)}>
              {samplePresets.map(p => (
                <option key={p.id} value={p.id}>{p.label}</option>
              ))}
            </select>
          </label>

          <label>
            Username
            <input name="USERNAME" value={form.USERNAME} onChange={updateField} />
          </label>

          <label>
            Level
            <input name="LEVEL" value={form.LEVEL} onChange={updateField} />
          </label>

          <label>
            XP
            <input name="XP" value={form.XP} onChange={updateField} />
          </label>

          <label>
            Rank
            <input name="RANK" value={form.RANK} onChange={updateField} />
          </label>

          <label>
            Progress
            <input name="PROGRESS_PERCENT" type="range" min="0" max="100" value={form.PROGRESS_PERCENT} onChange={updateField} />
            <span className="small">{form.PROGRESS_PERCENT}%</span>
          </label>

          <label>
            Scale
            <input name="scale" type="range" min="0.6" max="1.6" step="0.1" value={form.scale} onChange={updateField} />
            <span className="small">{form.scale}x</span>
          </label>
        </div>
      </header>

      <div className="badge-grid" style={{ ['--badge-scale']: form.scale }}>
        {rendered.map((s, i) => (
          <figure key={i} className="badge-card" aria-label={`Badge preview ${s.file}`}>
            <figcaption className="card-title">{s.name}</figcaption>
            <div className="svg-wrap" dangerouslySetInnerHTML={{ __html: s.svg }} />
          </figure>
        ))}
      </div>
    </section>
  );
}
