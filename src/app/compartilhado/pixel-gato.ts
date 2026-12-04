/**
 * 👾 MINI GATINHOS EM PIXEL ART — o "motor" dos sprites.
 *
 * Em vez de desenhar cada quadro à mão, cada pose é descrita com formas
 * simples (elipses para o corpo e a cabeça, "cápsulas" para as pernas e o
 * rabo) e depois RASTERIZADA numa grade pequena de 32 × 22 pixels, como um
 * sprite de videogame. Um contorno de 1 pixel é adicionado no final.
 *
 * As poses seguem o movimento de gatos reais (fotos de Muybridge, 1887):
 * - andar: as 4 patas em sequência (traseira, dianteira do mesmo lado...);
 * - trote: pares diagonais juntos;
 * - corrida: galope rotatório (estica → patas da frente pousam → encolhe → voa).
 *
 * Este arquivo não depende do Angular: ele só devolve grades de números
 * (um "material" por pixel). Quem pinta é o componente `MiniGato`.
 */

export const LARGURA = 32;
export const ALTURA = 22;
const CHAO = 21;

/** Material de cada pixel. 0 = vazio. */
export enum Mat {
  Vazio = 0,
  Pelo = 1,
  Listra = 2,
  Branco = 3,
  Longe = 4, // pernas do lado de lá (um pouco mais escuras)
  LongeBranco = 5,
  Olho = 6,
  Rosa = 7, // nariz, língua, orelha por dentro
  Boca = 8,
  Contorno = 9,
}

/** Todas as ações que um mini gatinho sabe fazer. */
export const ACOES = [
  'andar', 'trotar', 'correr', 'pular', 'sentar', 'abanar-rabo', 'lamber-pata', 'lavar-rosto',
  'bocejar', 'miar', 'deitar', 'dormir', 'amassar', 'espreguicar', 'espreitar', 'arrepiar',
  'rolar', 'cocar-orelha', 'parado',
] as const;
export type AcaoMini = (typeof ACOES)[number];

/** Quadros por segundo sugeridos para cada ação. */
export const FPS: Record<AcaoMini, number> = {
  andar: 9, trotar: 12, correr: 14, pular: 10, sentar: 3, 'abanar-rabo': 6, 'lamber-pata': 5,
  'lavar-rosto': 6, bocejar: 4, miar: 4, deitar: 2, dormir: 2, amassar: 5, espreguicar: 3,
  espreitar: 6, arrepiar: 4, rolar: 5, 'cocar-orelha': 12, parado: 3,
};

type P = { x: number; y: number };
const p = (x: number, y: number): P => ({ x, y });

// ───────────────────────── formas ─────────────────────────

type Forma =
  | { t: 'elipse'; c: P; rx: number; ry: number; ang: number; mat: Mat; parte: Parte }
  | { t: 'linha'; pts: P[]; r: number | number[]; mat: Mat; parte: Parte }
  | { t: 'tri'; a: P; b: P; c: P; mat: Mat; parte: Parte };

/** Parte do corpo (decide listras e manchas brancas). */
type Parte = 'corpo' | 'cabeca' | 'rabo' | 'perna' | 'pata' | 'barriga' | 'focinho' | 'detalhe';

function distSeg(q: P, a: P, b: P): { d: number; t: number } {
  const dx = b.x - a.x, dy = b.y - a.y;
  const l2 = dx * dx + dy * dy || 1e-6;
  const t = Math.max(0, Math.min(1, ((q.x - a.x) * dx + (q.y - a.y) * dy) / l2));
  return { d: Math.hypot(q.x - (a.x + t * dx), q.y - (a.y + t * dy)), t };
}

function dentro(f: Forma, q: P): boolean {
  if (f.t === 'elipse') {
    const r = (f.ang * Math.PI) / 180;
    const dx = q.x - f.c.x, dy = q.y - f.c.y;
    const u = dx * Math.cos(r) + dy * Math.sin(r);
    const v = -dx * Math.sin(r) + dy * Math.cos(r);
    return (u * u) / (f.rx * f.rx) + (v * v) / (f.ry * f.ry) <= 1;
  }
  if (f.t === 'linha') {
    for (let i = 0; i < f.pts.length - 1; i++) {
      const { d, t } = distSeg(q, f.pts[i], f.pts[i + 1]);
      const rs = Array.isArray(f.r) ? f.r : [f.r, f.r];
      const r0 = rs[Math.min(i, rs.length - 1)], r1 = rs[Math.min(i + 1, rs.length - 1)];
      if (d <= r0 + (r1 - r0) * t) return true;
    }
    return false;
  }
  const s = (a: P, b: P) => (q.x - b.x) * (a.y - b.y) - (a.x - b.x) * (q.y - b.y);
  const d1 = s(f.a, f.b), d2 = s(f.b, f.c), d3 = s(f.c, f.a);
  return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
}

// ───────────────────────── esqueleto da pose ─────────────────────────

/** Uma perna: lista de pontos (raiz → pata). */
type Perna = P[];

interface Pose {
  /** Tronco (elipse). */
  corpo: { c: P; rx: number; ry: number; ang: number };
  /** Volumes extras (anca, peito, costas arqueadas...). */
  extras?: { c: P; rx: number; ry: number; ang: number; branco?: boolean }[];
  cabeca: { c: P; ang: number };
  rabo: P[];
  raboGrosso?: number;
  /** tl/tp = traseira longe/perto; fl/fp = dianteira longe/perto. */
  pernas: { tl?: Perna; tp?: Perna; fl?: Perna; fp?: Perna };
  olhos?: 'aberto' | 'fechado';
  boca?: 0 | 1 | 2; // fechada, entreaberta, aberta
  lingua?: boolean;
  /** Gira e sobe a pose inteira (pulos). */
  giro?: number;
  sobe?: number;
}

/** Cinemática inversa de 2 ossos (devolve a articulação do meio). */
function joelho(raiz: P, alvo: P, a: number, b: number, dobra: 1 | -1): P {
  const dx = alvo.x - raiz.x, dy = alvo.y - raiz.y;
  const d = Math.min(Math.hypot(dx, dy), a + b - 0.01);
  const ang = Math.atan2(dy, dx);
  const abre = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d))));
  const t = ang + dobra * abre;
  return p(raiz.x + a * Math.cos(t), raiz.y + a * Math.sin(t));
}

/** Perna traseira: quadril → joelho (para a frente) → jarrete (para trás) → pata. */
function traseira(quadril: P, pata: P, inclina = 0.35): Perna {
  const jarrete = p(pata.x - 2.2 * Math.sin(inclina), pata.y - 2.2 * Math.cos(inclina));
  return [quadril, joelho(quadril, jarrete, 3.6, 3.4, -1), jarrete, pata];
}

/** Perna dianteira: ombro → cotovelo (para trás) → pata. */
function dianteira(ombro: P, pata: P): Perna {
  return [ombro, joelho(ombro, pata, 3.7, 4.1, 1), pata];
}

const suave = (t: number) => t * t * (3 - 2 * t);
const frac = (t: number) => t - Math.floor(t);

/** Onde está uma pata na fase `u` do passo (apoio no chão, depois arco no ar). */
function pisada(u: number, x0: number, apoio: number, passada: number, altura: number): P {
  if (u < apoio) return p(x0 + passada * (0.5 - u / apoio), CHAO - 0.6);
  const w = (u - apoio) / (1 - apoio);
  return p(x0 + passada * (-0.5 + suave(w)), CHAO - 0.6 - altura * Math.sin(Math.PI * w));
}

/** Rabo como curva suave: base, direção inicial (graus), curvatura por segmento. */
function rabo(base: P, ang: number, curva: number, seg = 4, comp = 2.6): P[] {
  const pts = [base];
  let a = (ang * Math.PI) / 180;
  for (let i = 0; i < seg; i++) {
    const u = pts[pts.length - 1];
    pts.push(p(u.x + comp * Math.cos(a), u.y + comp * Math.sin(a)));
    a += (curva * Math.PI) / 180;
  }
  return pts;
}

// Proporções do gatinho em pé
const QUADRIL = p(9, 14);
const OMBRO = p(19.5, 14);

function emPe(extra: Partial<Pose> = {}): Pose {
  return {
    corpo: { c: p(14, 13.2), rx: 7.6, ry: 3.3, ang: 0 },
    extras: [{ c: p(19, 14), rx: 2.6, ry: 3.2, ang: 0 }],
    cabeca: { c: p(23.6, 9.4), ang: 0 },
    rabo: rabo(p(7, 12), 200, 28),
    pernas: {
      tl: traseira(p(9.6, 14), p(10.4, CHAO - 0.6)),
      tp: traseira(QUADRIL, p(8.2, CHAO - 0.6)),
      fl: dianteira(p(20, 14), p(20.6, CHAO - 0.6)),
      fp: dianteira(OMBRO, p(19.2, CHAO - 0.6)),
    },
    ...extra,
  };
}

/** Andar (sequência lateral) e trote (pares diagonais). */
function marcha(t: number, trote: boolean): Pose {
  const apoio = trote ? 0.5 : 0.62;
  const passada = trote ? 7 : 6;
  const altura = trote ? 1.6 : 1.1;
  const fases = trote ? [0, 0.5, 0.5, 0] : [0, 0.5, 0.25, 0.75];
  const f = (i: number) => frac(t - fases[i]);
  const tp = pisada(f(0), 8.8, apoio, passada, altura);
  const tl = pisada(f(1), 10, apoio, passada, altura);
  const fp = pisada(f(2), 20.4, apoio, passada, altura);
  const fl = pisada(f(3), 21.4, apoio, passada, altura);
  // o corpo sobe um pouquinho quando as patas estão bem embaixo
  const sobe = 0.35 * Math.cos(4 * Math.PI * t);
  const q = p(QUADRIL.x, QUADRIL.y - sobe);
  const o = p(OMBRO.x, OMBRO.y - sobe * 0.6);
  return emPe({
    corpo: { c: p(14, 13.2 - sobe * 0.8), rx: 7.6, ry: 3.3, ang: 0 },
    extras: [{ c: p(19, 14 - sobe * 0.6), rx: 2.6, ry: 3.2, ang: 0 }],
    cabeca: { c: p(23.8, 9.6 - sobe * 0.3 + (trote ? 0.5 : 0)), ang: 0 },
    rabo: trote ? rabo(p(7, 12), 192, 8 + 4 * Math.sin(2 * Math.PI * t)) : rabo(p(7, 12), 205, 26 + 6 * Math.sin(2 * Math.PI * t)),
    pernas: {
      tl: traseira(p(q.x + 0.6, q.y), tl, tl.y < CHAO - 0.7 ? 0.9 : 0.35),
      tp: traseira(q, tp, tp.y < CHAO - 0.7 ? 0.9 : 0.35),
      fl: dianteira(p(o.x + 0.5, o.y), fl),
      fp: dianteira(o, fp),
    },
  });
}

/**
 * Galope em 6 quadros-chave, copiados das fotos de Muybridge:
 * estica no ar → dianteiras pousam → dianteiras empurram e as traseiras vêm
 * por baixo → encolhido no ar → traseiras pousam → traseiras empurram.
 */
const GALOPE: { sobe: number; estica: number; tl: P; tp: P; fl: P; fp: P }[] = [
  { sobe: 1.4, estica: 1, tp: p(-6.5, -3.2), tl: p(-5.2, -2.6), fp: p(6.5, -3), fl: p(5.2, -3.6) },
  { sobe: 0.4, estica: 0.6, tp: p(-5, -3.4), tl: p(-4, -3), fp: p(3, 0), fl: p(4.8, -1.4) },
  { sobe: 0, estica: -0.3, tp: p(-1, -3.6), tl: p(0, -3.4), fp: p(-1.5, 0), fl: p(0.5, 0) },
  { sobe: 0.9, estica: -1, tp: p(2.6, -2.6), tl: p(3.6, -2.4), fp: p(-3.8, -2.6), fl: p(-2.8, -3) },
  { sobe: 0.2, estica: -0.6, tp: p(2.6, 0), tl: p(3.8, -1.2), fp: p(1, -3.4), fl: p(2.2, -3.6) },
  { sobe: 0.5, estica: 0.3, tp: p(-2, 0), tl: p(-0.8, 0), fp: p(4.6, -3.2), fl: p(5.6, -3.6) },
];

function galope(t: number): Pose {
  const n = GALOPE.length;
  const k = Math.floor(frac(t) * n);
  const g = GALOPE[k];
  const q = p(QUADRIL.x - 1.4 * g.estica + 0.4, QUADRIL.y - 0.6 - g.sobe);
  const o = p(OMBRO.x + 1.2 * g.estica - 0.4, OMBRO.y - 0.4 - g.sobe);
  const chao = (b: P, d: P) => p(b.x + d.x, CHAO - 0.6 + d.y);
  const curva = g.estica < 0 ? -8 * g.estica : 0; // costas arqueadas quando encolhe
  return {
    corpo: { c: p((q.x + o.x) / 2, 13.4 - g.sobe), rx: 7.2 + 0.8 * g.estica, ry: 3.2 - 0.2 * g.estica, ang: 0 },
    extras: [
      { c: p(o.x - 0.6, o.y), rx: 2.6, ry: 3, ang: 0 },
      { c: p((q.x + o.x) / 2, 11 - g.sobe), rx: 4.6, ry: 1.2 + curva / 6, ang: 0 },
    ],
    cabeca: { c: p(o.x + 4.6, 10.4 - g.sobe), ang: 6 },
    rabo: rabo(p(q.x - 1.8, q.y - 1.6), 182 + 10 * g.estica, 4 + 3 * g.estica),
    pernas: {
      tl: traseira(p(q.x + 0.6, q.y), chao(q, g.tl), 1.1),
      tp: traseira(q, chao(q, g.tp), g.tp.y === 0 ? 0.6 : 1.2),
      fl: dianteira(p(o.x + 0.5, o.y), chao(o, g.fl)),
      fp: dianteira(o, chao(o, g.fp)),
    },
  };
}

/** Quanto o gato está no ar em cada quadro do pulo (0–1). O componente faz a subida. */
export const ALTURA_PULO = [0, 0, 0.25, 0.85, 1, 0.55, 0.05, 0];

/** Pulo em 8 quadros: agacha, impulso, voo, pouso com as dianteiras, recupera. */
function pulo(t: number): Pose {
  const k = Math.floor(frac(t) * 8);
  const agachado = (fundo: number): Pose =>
    emPe({
      corpo: { c: p(14, 14.4 + fundo), rx: 7.4, ry: 3.2, ang: -4 },
      extras: [{ c: p(19, 15 + fundo), rx: 2.6, ry: 3, ang: 0 }],
      cabeca: { c: p(23.4, 11 + fundo), ang: 0 },
      rabo: rabo(p(7, 13.5 + fundo), 190, 6),
      pernas: {
        tl: traseira(p(9.6, 15.5 + fundo), p(12, CHAO - 0.6), 1.3),
        tp: traseira(p(9, 15.5 + fundo), p(11, CHAO - 0.6), 1.3),
        fl: dianteira(p(20, 15 + fundo), p(21.6, CHAO - 0.6)),
        fp: dianteira(p(19.5, 15 + fundo), p(20.8, CHAO - 0.6)),
      },
    });
  switch (k) {
    case 0: return agachado(0.6);
    case 1: return agachado(1.8);
    case 2: // impulso: traseiras esticam, corpo aponta para cima
      return {
        corpo: { c: p(14.5, 11.5), rx: 8, ry: 3, ang: -24 },
        extras: [{ c: p(19, 9.6), rx: 2.6, ry: 2.8, ang: -24 }],
        cabeca: { c: p(23, 5), ang: -16 },
        rabo: rabo(p(7.4, 15), 160, -6),
        pernas: {
          tl: traseira(p(9.4, 15), p(5.8, CHAO - 0.6), 0.1),
          tp: traseira(p(8.8, 15), p(5, CHAO - 0.8), 0.1),
          fl: dianteira(p(20, 9.8), p(23.4, 9.6)),
          fp: dianteira(p(19.4, 10), p(22.6, 10.8)),
        },
        sobe: -2,
      };
    case 3: // voo esticado
    case 4: // voo encolhido
      return {
        corpo: { c: p(14.5, 11), rx: k === 3 ? 8.2 : 7.4, ry: 3.1, ang: k === 3 ? -8 : 2 },
        extras: [{ c: p(19.5, 11), rx: 2.6, ry: 2.8, ang: 0 }],
        cabeca: { c: p(24, 7.4), ang: 0 },
        rabo: rabo(p(7, 10.5), 185, k === 3 ? 4 : 14),
        pernas: k === 3
          ? {
            tl: traseira(p(9.4, 12.2), p(4.6, 16), 1.4), tp: traseira(p(9, 12.4), p(3.8, 16.6), 1.4),
            fl: dianteira(p(20, 11.6), p(25.6, 13.2)), fp: dianteira(p(19.5, 11.8), p(24.8, 14)),
          }
          : {
            tl: traseira(p(9.4, 12.4), p(12, 17), 1.4), tp: traseira(p(9, 12.6), p(11, 17.4), 1.4),
            fl: dianteira(p(20, 11.6), p(22.6, 17.2)), fp: dianteira(p(19.5, 11.8), p(21.6, 17.6)),
          },
        sobe: -2,
      };
    case 5: // descendo: dianteiras procuram o chão
      return {
        corpo: { c: p(14.5, 11.8), rx: 8, ry: 3.1, ang: 16 },
        extras: [{ c: p(19.6, 13.6), rx: 2.6, ry: 2.8, ang: 16 }],
        cabeca: { c: p(24, 11.4), ang: 14 },
        rabo: rabo(p(7.2, 9), 200, 10),
        pernas: {
          tl: traseira(p(9.4, 9.8), p(7, 13.2), 1.3), tp: traseira(p(9, 10), p(6.2, 13.6), 1.3),
          fl: dianteira(p(20, 14.6), p(23, 20.2)), fp: dianteira(p(19.4, 14.6), p(22, 20.4)),
        },
        sobe: -1,
      };
    case 6: // pouso: dianteiras no chão, traseiras chegando
      return {
        corpo: { c: p(14, 13.8), rx: 7.6, ry: 3.2, ang: 8 },
        extras: [{ c: p(19.4, 15), rx: 2.6, ry: 3, ang: 8 }],
        cabeca: { c: p(23.6, 12), ang: 6 },
        rabo: rabo(p(7, 12), 196, 8),
        pernas: {
          tl: traseira(p(9.4, 13), p(11.6, 18.6), 1.2), tp: traseira(p(9, 13.2), p(10.8, 19), 1.2),
          fl: dianteira(p(20, 15.6), p(21.2, CHAO - 0.6)), fp: dianteira(p(19.4, 15.6), p(20.4, CHAO - 0.6)),
        },
      };
    default:
      return agachado(1.2);
  }
}

// ── poses sentadas e deitadas ──

function sentado(extra: Partial<Pose> & { pataErguida?: P } = {}): Pose {
  const pata = extra.pataErguida;
  const ombro = p(17.6, 12.4);
  return {
    corpo: { c: p(15.4, 13.4), rx: 3.6, ry: 5.6, ang: 10 },
    extras: [
      { c: p(12.8, 16.8), rx: 4.4, ry: 4.2, ang: 0 }, // anca
      { c: p(17.4, 12.4), rx: 2.6, ry: 3.6, ang: 0, branco: true }, // peito
    ],
    cabeca: { c: p(18.4, 6.2), ang: 0 },
    rabo: [p(9, 19.6), p(6.4, 20.4), p(4, 20), p(2.8, 18.4)],
    pernas: {
      tp: [p(13.6, 19.6), p(16.6, 20.4)],
      fl: dianteira(p(16.6, 12.6), p(17, CHAO - 0.6)),
      fp: pata ? [ombro, joelho(ombro, pata, 3.4, 3.4, 1), pata] : dianteira(ombro, p(18.4, CHAO - 0.6)),
    },
    ...extra,
  };
}

function deitado(extra: Partial<Pose> = {}): Pose {
  return {
    corpo: { c: p(14.6, 17.4), rx: 8, ry: 3.4, ang: 0 },
    extras: [{ c: p(9.6, 17.6), rx: 3.6, ry: 3.2, ang: 0 }],
    cabeca: { c: p(23.2, 13.6), ang: 0 },
    rabo: [p(7, 19), p(8.6, 20.6), p(13, 20.8), p(17, 20.6)],
    pernas: { fp: [p(20, 19.4), p(25.6, 20.2)], fl: [p(19.4, 19.6), p(24.4, 20.4)] },
    ...extra,
  };
}

/** Monta a pose de uma ação num instante `t` (0–1 = um ciclo completo). */
export function pose(acao: AcaoMini, t: number): Pose {
  const ondaRabo = Math.sin(2 * Math.PI * t);
  switch (acao) {
    case 'andar': return marcha(t, false);
    case 'trotar': return marcha(t, true);
    case 'correr': return galope(t);
    case 'pular': return pulo(t);
    case 'parado': return emPe({ olhos: frac(t) > 0.9 ? 'fechado' : 'aberto' });
    case 'sentar': return sentado({ olhos: frac(t) > 0.85 ? 'fechado' : 'aberto' });
    case 'abanar-rabo': {
      const a = -90 + 60 * ondaRabo;
      return sentado({ rabo: rabo(p(9, 19.4), 180 + 0.5 * (a + 90), a / 3, 4, 2.4) });
    }
    case 'lamber-pata': {
      const lambe = frac(t * 2) < 0.5;
      return sentado({
        pataErguida: p(20.8, 9.6),
        cabeca: { c: p(19.4, 7.4 + (lambe ? 0.6 : 0)), ang: 14 },
        olhos: 'fechado', boca: lambe ? 1 : 0, lingua: lambe,
      });
    }
    case 'lavar-rosto': {
      const y = 6.4 + 2.2 * Math.abs(ondaRabo);
      return sentado({ pataErguida: p(21.4, y), cabeca: { c: p(18.6, 6.6), ang: 6 }, olhos: 'fechado' });
    }
    case 'bocejar': {
      const k = Math.floor(frac(t) * 6);
      const boca = ([0, 1, 2, 2, 1, 0] as const)[k];
      return sentado({ cabeca: { c: p(18.6, 6.2), ang: boca === 2 ? -14 : -4 * boca }, boca, olhos: boca ? 'fechado' : 'aberto', lingua: boca === 2 });
    }
    case 'miar': {
      const boca = frac(t) < 0.4 ? 0 : frac(t) < 0.55 ? 1 : frac(t) < 0.85 ? 2 : 1;
      return sentado({ cabeca: { c: p(18.6, 6.2), ang: -6 }, boca });
    }
    case 'deitar': return deitado({ olhos: frac(t) > 0.8 ? 'fechado' : 'aberto' });
    case 'dormir': {
      const r = 0.25 * ondaRabo; // respiração
      return deitado({
        corpo: { c: p(14.6, 17.4 - r), rx: 8, ry: 3.4 + r, ang: 0 },
        cabeca: { c: p(22.6, 16), ang: 10 }, olhos: 'fechado',
      });
    }
    case 'amassar': {
      const lado = frac(t) < 0.5;
      return deitado({
        corpo: { c: p(14, 16.6), rx: 7.6, ry: 3.6, ang: -6 },
        cabeca: { c: p(22.8, 11.6), ang: 0 }, olhos: 'fechado',
        pernas: {
          fp: dianteira(p(20, 15.4), p(23.4, CHAO - 0.6 - (lado ? 1.6 : 0))),
          fl: dianteira(p(19.4, 15.6), p(22.4, CHAO - 0.6 - (lado ? 0 : 1.6))),
        },
      });
    }
    case 'espreguicar': {
      const k = frac(t) < 0.5 ? 0 : 1;
      return {
        corpo: { c: p(13.4, 14.4 + k * 0.4), rx: 7.8, ry: 3, ang: 16 },
        extras: [{ c: p(9, 12.6), rx: 3.4, ry: 3, ang: 0 }],
        cabeca: { c: p(22.6, 15 + k * 0.6), ang: -10 },
        rabo: rabo(p(6.6, 10.4), 250, 20 + 6 * k),
        pernas: {
          tl: traseira(p(9.4, 13.4), p(9.4, CHAO - 0.6), 0.1),
          tp: traseira(p(8.8, 13.6), p(7.8, CHAO - 0.6), 0.1),
          fl: [p(18.6, 18), p(23, 19.8), p(27 + k, 20.2)],
          fp: [p(18, 18.2), p(22.4, 20.2), p(26.4 + k, 20.4)],
        },
        olhos: 'fechado', boca: k ? 1 : 0,
      };
    }
    case 'espreitar': {
      const rebola = 0.7 * Math.sin(4 * Math.PI * t);
      return {
        corpo: { c: p(14.4, 16.6), rx: 7.6, ry: 2.8, ang: -3 },
        extras: [{ c: p(9.6 + rebola, 15.8), rx: 3.4, ry: 3, ang: 0 }],
        cabeca: { c: p(24, 14.6), ang: 0 },
        rabo: rabo(p(6.6, 15.6), 185, -6 + 12 * ondaRabo),
        pernas: {
          tl: traseira(p(10 + rebola, 17), p(12.4, CHAO - 0.6), 1.4),
          tp: traseira(p(9.4 + rebola, 17.2), p(11.4, CHAO - 0.6), 1.4),
          fl: dianteira(p(20.4, 17.4), p(22.6, CHAO - 0.6)),
          fp: dianteira(p(19.8, 17.6), p(21.8, CHAO - 0.6)),
        },
      };
    }
    case 'arrepiar': {
      const k = frac(t) < 0.5 ? 0 : 0.4;
      return emPe({
        corpo: { c: p(14, 11.6 - k), rx: 7, ry: 3.4, ang: 0 },
        extras: [{ c: p(14, 9 - k), rx: 5, ry: 2.6, ang: 0 }, { c: p(19, 12.6), rx: 2.6, ry: 3, ang: 0 }],
        cabeca: { c: p(23.4, 10.6), ang: 8 },
        rabo: rabo(p(7.4, 10), 265, 10, 4, 2.6), raboGrosso: 1.6,
        pernas: {
          tl: traseira(p(9.6, 12.6), p(9.6, CHAO - 0.6), 0.2), tp: traseira(p(9, 12.8), p(8, CHAO - 0.6), 0.2),
          fl: dianteira(p(20, 12.8), p(21.4, CHAO - 0.6)), fp: dianteira(p(19.5, 13), p(20.4, CHAO - 0.6)),
        },
        boca: 1,
      });
    }
    case 'rolar': {
      const m = 0.8 * ondaRabo;
      return {
        corpo: { c: p(15, 17.4), rx: 8, ry: 3.2, ang: 0 },
        extras: [],
        cabeca: { c: p(23.8, 17), ang: 180 },
        rabo: [p(7, 18), p(4.6, 19.6), p(2.6, 20)],
        pernas: {
          tl: [p(10.4, 15.4), p(9 + m, 12), p(11 + m, 10.6)],
          tp: [p(9.8, 15.6), p(8 - m, 12.4), p(9.6 - m, 10.8)],
          fl: [p(19.4, 15.2), p(20.6 - m, 12), p(19 - m, 10.6)],
          fp: [p(18.8, 15.4), p(19.6 + m, 12.2), p(18 + m, 11)],
        },
        olhos: 'aberto',
      };
    }
    case 'cocar-orelha': {
      const y = frac(t * 2) < 0.5 ? 8.4 : 9.4;
      return sentado({
        cabeca: { c: p(18.4, 6.8), ang: 16 }, olhos: 'fechado',
        pernas: {
          tp: [p(13, 16.6), p(17.6, 15), p(20.4, y)],
          fl: dianteira(p(16.6, 12.6), p(17, CHAO - 0.6)),
          fp: dianteira(p(17.6, 12.4), p(18.4, CHAO - 0.6)),
        },
      });
    }
  }
}

// ───────────────────────── rasterização ─────────────────────────

/** Cabeça: crânio, bochechas, orelhas, focinho, olho e nariz (relativos ao centro, girados). */
function formasCabeca(c: P, ang: number, olhos: 'aberto' | 'fechado', boca: number, lingua: boolean): Forma[] {
  const r = (ang * Math.PI) / 180;
  const g = (x: number, y: number) => p(c.x + x * Math.cos(r) - y * Math.sin(r), c.y + x * Math.sin(r) + y * Math.cos(r));
  const f: Forma[] = [
    { t: 'tri', a: g(-2.8, -1.4), b: g(-1.8, -4.9), c: g(0.2, -2.4), mat: Mat.Pelo, parte: 'cabeca' },
    { t: 'tri', a: g(0.2, -2.6), b: g(2.2, -5.1), c: g(3, -1.6), mat: Mat.Pelo, parte: 'cabeca' },
    { t: 'elipse', c: g(0, 0), rx: 3.5, ry: 3, ang, mat: Mat.Pelo, parte: 'cabeca' },
    { t: 'elipse', c: g(2.6, 1), rx: 1.8, ry: 1.4, ang, mat: Mat.Pelo, parte: 'focinho' },
    { t: 'elipse', c: g(1.7, -3.2), rx: 0.5, ry: 0.8, ang, mat: Mat.Rosa, parte: 'detalhe' },
  ];
  if (olhos === 'aberto') f.push({ t: 'elipse', c: g(1.6, -0.6), rx: 0.55, ry: 0.75, ang: 0, mat: Mat.Olho, parte: 'detalhe' });
  else f.push({ t: 'linha', pts: [g(1, -0.3), g(2.2, -0.3)], r: 0.3, mat: Mat.Contorno, parte: 'detalhe' });
  f.push({ t: 'elipse', c: g(4.1, 0.3), rx: 0.5, ry: 0.5, ang: 0, mat: Mat.Rosa, parte: 'detalhe' });
  if (boca) {
    f.push({ t: 'elipse', c: g(3.4, 1.9), rx: 0.9, ry: boca === 2 ? 1.1 : 0.55, ang, mat: Mat.Boca, parte: 'detalhe' });
    if (lingua) f.push({ t: 'elipse', c: g(3.6, 2.4), rx: 0.6, ry: 0.5, ang, mat: Mat.Rosa, parte: 'detalhe' });
  }
  return f;
}

function formasPose(ps: Pose): Forma[] {
  const f: Forma[] = [];
  const perna = (pts: Perna | undefined, longe: boolean) => {
    if (!pts) return;
    const mat = longe ? Mat.Longe : Mat.Pelo;
    f.push({ t: 'linha', pts, r: [1.25, 1.05, 0.95, 0.9], mat, parte: 'perna' });
    const fim = pts[pts.length - 1];
    f.push({ t: 'elipse', c: p(fim.x + 0.5, fim.y), rx: 1.2, ry: 0.75, ang: 0, mat, parte: 'pata' });
  };
  perna(ps.pernas.tl, true);
  perna(ps.pernas.fl, true);
  f.push({ t: 'linha', pts: ps.rabo, r: [ps.raboGrosso ?? 1.05, (ps.raboGrosso ?? 1.05) * 0.85, 0.85, 0.75, 0.7], mat: Mat.Pelo, parte: 'rabo' });
  for (const e of ps.extras ?? []) f.push({ t: 'elipse', c: e.c, rx: e.rx, ry: e.ry, ang: e.ang, mat: Mat.Pelo, parte: 'corpo' });
  f.push({ t: 'elipse', ...ps.corpo, mat: Mat.Pelo, parte: 'corpo' });
  // barriga (fica branca no frajola)
  const cp = ps.corpo;
  f.push({ t: 'elipse', c: p(cp.c.x + 2.4, cp.c.y + cp.ry * 0.55), rx: cp.rx * 0.6, ry: cp.ry * 0.45, ang: cp.ang, mat: Mat.Pelo, parte: 'barriga' });
  for (const e of ps.extras ?? []) if (e.branco) f.push({ t: 'elipse', c: e.c, rx: e.rx * 0.6, ry: e.ry * 0.8, ang: e.ang, mat: Mat.Pelo, parte: 'barriga' });
  perna(ps.pernas.tp, false);
  perna(ps.pernas.fp, false);
  f.push(...formasCabeca(ps.cabeca.c, ps.cabeca.ang, ps.olhos ?? 'aberto', ps.boca ?? 0, !!ps.lingua));
  return f;
}

/** Aplica giro/subida (pulos) em todas as formas. */
function transformar(f: Forma[], giro: number, sobe: number): Forma[] {
  if (!giro && !sobe) return f;
  const r = (giro * Math.PI) / 180, c = p(LARGURA / 2, ALTURA / 2);
  const g = (q: P) => p(c.x + (q.x - c.x) * Math.cos(r) - (q.y - c.y) * Math.sin(r), c.y + (q.x - c.x) * Math.sin(r) + (q.y - c.y) * Math.cos(r) - sobe);
  return f.map((x) =>
    x.t === 'elipse' ? { ...x, c: g(x.c), ang: x.ang + giro }
      : x.t === 'linha' ? { ...x, pts: x.pts.map(g) }
        : { ...x, a: g(x.a), b: g(x.b), c: g(x.c) },
  );
}

export type Padrao = 'liso' | 'rajado' | 'frajola';

/**
 * Desenha um quadro: devolve um array LARGURA × ALTURA com o material de
 * cada pixel (veja `Mat`). As listras e manchas brancas dependem do `padrao`.
 */
export function rasterizar(ps: Pose, padrao: Padrao): Uint8Array {
  const formas = transformar(formasPose(ps), ps.giro ?? 0, ps.sobe ?? 0);
  const g = new Uint8Array(LARGURA * ALTURA);
  for (let y = 0; y < ALTURA; y++) {
    for (let x = 0; x < LARGURA; x++) {
      const q = p(x + 0.5, y + 0.5);
      for (const f of formas) {
        if (!dentro(f, q)) continue;
        let m = f.mat;
        if (m === Mat.Pelo || m === Mat.Longe) {
          const longe = m === Mat.Longe;
          if (padrao === 'frajola' && (f.parte === 'pata' || f.parte === 'barriga' || f.parte === 'focinho')) m = longe ? Mat.LongeBranco : Mat.Branco;
          else if (padrao === 'rajado' && !longe) {
            if (f.parte === 'corpo' && (x + (y >> 1)) % 4 === 0) m = Mat.Listra;
            if (f.parte === 'rabo' && (x + y) % 3 === 0) m = Mat.Listra;
            if (f.parte === 'cabeca' && y < ps.cabeca.c.y - 1.4 - (ps.sobe ?? 0) && x % 2 === 0) m = Mat.Listra;
          }
        }
        g[y * LARGURA + x] = m; // formas seguintes ficam por cima
      }
    }
  }
  // Contorno de 1 pixel em volta de tudo
  const out = g.slice();
  for (let y = 0; y < ALTURA; y++) {
    for (let x = 0; x < LARGURA; x++) {
      if (g[y * LARGURA + x]) continue;
      const viz = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => {
        const nx = x + dx, ny = y + dy;
        return nx >= 0 && ny >= 0 && nx < LARGURA && ny < ALTURA && g[ny * LARGURA + nx] && g[ny * LARGURA + nx] !== Mat.Contorno;
      });
      if (viz) out[y * LARGURA + x] = Mat.Contorno;
    }
  }
  return out;
}

/** Número de quadros de cada ação (o ciclo é dividido igualmente). */
export const QUADROS: Record<AcaoMini, number> = {
  andar: 8, trotar: 6, correr: 6, pular: 8, sentar: 8, 'abanar-rabo': 8, 'lamber-pata': 4,
  'lavar-rosto': 6, bocejar: 6, miar: 8, deitar: 8, dormir: 6, amassar: 2, espreguicar: 2,
  espreitar: 8, arrepiar: 2, rolar: 6, 'cocar-orelha': 4, parado: 10,
};

const cache = new Map<string, Uint8Array[]>();

/** Todos os quadros de uma ação (guardados em cache). */
export function quadros(acao: AcaoMini, padrao: Padrao): Uint8Array[] {
  const chave = acao + padrao;
  let q = cache.get(chave);
  if (!q) {
    const n = QUADROS[acao];
    q = Array.from({ length: n }, (_, i) => rasterizar(pose(acao, i / n), padrao));
    cache.set(chave, q);
  }
  return q;
}
