/**
 * 🦴 ESQUELETO DO GATO DE PERFIL
 *
 * Funções puras (sem Angular) que calculam, a cada quadro, onde fica cada
 * articulação do gato desenhado em `gato-perfil.ts`.
 *
 * Como um gato de verdade se move (o que este arquivo imita):
 * - As PATAS FICAM PARADAS NO CHÃO enquanto apoiam o peso (fase de apoio)
 *   e o corpo passa por cima delas. Depois sobem num arco baixo (fase aérea).
 * - ANDAR: sequência lateral — traseira esq., dianteira esq., traseira dir.,
 *   dianteira dir., cada uma ¼ de ciclo depois da outra. Cada pata fica ~62%
 *   do tempo no chão; o gato nunca fica sem apoio.
 * - Quando uma pata apoia bem embaixo do corpo, ela EMPURRA aquele lado para
 *   cima: os ombros (com as escápulas aparecendo nas costas) e o quadril sobem
 *   e descem alternados. A CABEÇA fica quase parada, mirando em frente.
 * - TROTE: patas em pares diagonais, metade do tempo no chão.
 * - GALOPE (rotatório, como o de felinos): traseiras quase juntas, depois as
 *   dianteiras, e um momento no ar com o corpo encolhido. A COLUNA dobra e
 *   estica (encolhe quando as traseiras vão para a frente, estica quando as
 *   dianteiras se lançam).
 * - PULO: agacha (antecipação), empurra com as traseiras, voa esticado,
 *   aterrissa primeiro com as dianteiras e depois com as traseiras, e amortece.
 *
 * Unidades: as do viewBox do SVG (160 × 104). O chão fica em y = 100 e o gato
 * olha para a direita (+x).
 */

export interface Ponto {
  x: number;
  y: number;
}

/** O esqueleto é um "dicionário" de pontos, fácil de interpolar entre poses. */
export type Esqueleto = Record<string, Ponto>;

export type ModoGato = 'parado' | 'andar' | 'trote' | 'galope' | 'agachado' | 'espreguicando' | 'pulo';

const CHAO = 100;

/** Medidas dos ossos (em unidades do SVG). */
const OSSOS = {
  coxa: 22, // quadril → joelho
  canela: 24, // joelho → jarrete (o "calcanhar", que fica alto no gato)
  metatarso: 19, // jarrete → pata
  braco: 20, // ombro → cotovelo
  antebraco: 24, // cotovelo → punho
  mao: 7.5, // punho → dedos
};

/** Posição de descanso das "cinturas": quadril e ombro. */
const QUADRIL = { x: 46, y: 50 };
const OMBRO = { x: 110, y: 54 };

/**
 * Parâmetros de cada marcha.
 * - ciclo: segundos por ciclo completo (na velocidade 1)
 * - apoio: fração do ciclo em que cada pata fica no chão
 * - passada: quanto a pata anda para trás durante o apoio (unidades)
 * - altura: quanto a pata sobe na fase aérea
 * - sobe: quanto ombro/quadril sobem quando uma pata apoia embaixo deles
 * - fases: momento (0–1) em que cada pata toca o chão
 *   [traseira de cá, traseira de lá, dianteira de cá, dianteira de lá]
 */
export const MARCHAS = {
  andar: { ciclo: 1.0, apoio: 0.62, passada: 40, altura: 7, sobe: 2.2, fases: [0, 0.5, 0.25, 0.75] },
  trote: { ciclo: 0.6, apoio: 0.45, passada: 50, altura: 10, sobe: 2.6, fases: [0, 0.5, 0.5, 0] },
  galope: { ciclo: 0.46, apoio: 0.2, passada: 52, altura: 16, sobe: 1.5, fases: [0, 0.07, 0.45, 0.52] },
} as const;
export type NomeMarcha = keyof typeof MARCHAS;

/**
 * Quantos px/s o gato anda por px de tamanho, na velocidade 1.
 * (passada / largura do desenho) / (tempo de apoio)
 */
export function passadaPorTamanho(marcha: NomeMarcha): number {
  const m = MARCHAS[marcha];
  return m.passada / 160 / (m.apoio * m.ciclo);
}

// ───────────────────────── utilidades de geometria ─────────────────────────

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const suave = (t: number) => t * t * (3 - 2 * t); // smoothstep
const limitar = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const graus = (g: number) => (g * Math.PI) / 180;
const frac = (v: number) => v - Math.floor(v);

/**
 * Cinemática inversa de 2 ossos: dado o início (raiz), o alvo e o tamanho
 * dos ossos, devolve onde fica a articulação do meio (joelho/cotovelo).
 * `dobra` = -1 dobra para a frente (joelho), +1 para trás (cotovelo).
 * Também devolve a ponta real (se o alvo estiver longe demais, a perna estica).
 */
function cinematicaInversa(raiz: Ponto, alvo: Ponto, a: number, b: number, dobra: 1 | -1) {
  const dx = alvo.x - raiz.x;
  const dy = alvo.y - raiz.y;
  const d = limitar(Math.hypot(dx, dy), Math.abs(a - b) + 0.01, a + b - 0.01);
  const angulo = Math.atan2(dy, dx);
  const abertura = Math.acos(limitar((a * a + d * d - b * b) / (2 * a * d), -1, 1));
  const t = angulo + dobra * abertura;
  const meio = { x: raiz.x + a * Math.cos(t), y: raiz.y + a * Math.sin(t) };
  const dir = Math.atan2(alvo.y - meio.y, alvo.x - meio.x);
  const ponta = { x: meio.x + b * Math.cos(dir), y: meio.y + b * Math.sin(dir) };
  return { meio, ponta };
}

/** Gira o ponto `p` em torno de `centro` (graus, sentido horário na tela). */
function girar(p: Ponto, centro: Ponto, g: number): Ponto {
  const r = graus(g);
  const dx = p.x - centro.x;
  const dy = p.y - centro.y;
  return { x: centro.x + dx * Math.cos(r) - dy * Math.sin(r), y: centro.y + dx * Math.sin(r) + dy * Math.cos(r) };
}

// ───────────────────────── trajetória de uma pata ─────────────────────────

/**
 * Onde está uma pata na fase `u` (0–1) do ciclo, relativa ao ponto neutro `x0`.
 * - Apoio: anda para trás em linha reta, no chão (o corpo é que vai para a frente).
 * - Aérea: volta para a frente num arco baixo.
 * Devolve também `s` (progresso do apoio, 0–1) ou `w` (progresso da fase aérea).
 */
function trajetoria(u: number, x0: number, apoio: number, passada: number, altura: number) {
  if (u < apoio) {
    const s = u / apoio;
    return { x: x0 + passada * (0.5 - s), y: CHAO, noChao: true, s, w: 0 };
  }
  const w = (u - apoio) / (1 - apoio);
  return { x: x0 + passada * (-0.5 + suave(w)), y: CHAO - altura * Math.sin(Math.PI * w), noChao: false, s: 1, w };
}

// ───────────────────────── montagem das pernas ─────────────────────────

/**
 * Perna traseira: a pata é o alvo. O metatarso (jarrete → pata) se inclina:
 * quase em pé quando a pata pousa, com o "calcanhar" subindo no fim do apoio
 * e dobrando para trás na fase aérea. Depois, coxa + canela por cinemática inversa.
 */
function pernaTraseira(quadril: Ponto, pata: Ponto, inclinacao: number) {
  const r = graus(inclinacao);
  const jarreteAlvo = { x: pata.x + OSSOS.metatarso * Math.sin(r), y: pata.y - OSSOS.metatarso * Math.cos(r) };
  const { meio: joelho, ponta: jarrete } = cinematicaInversa(quadril, jarreteAlvo, OSSOS.coxa, OSSOS.canela, -1);
  // Se a perna esticou ao máximo, a pata acompanha o jarrete
  const pataReal = { x: jarrete.x - OSSOS.metatarso * Math.sin(r), y: jarrete.y + OSSOS.metatarso * Math.cos(r) };
  return { quadril, joelho, jarrete, pata: pataReal };
}

/**
 * Perna dianteira: os dedos são o alvo. A "mão" (punho → dedos) muda de ângulo:
 * deitada no apoio, em pé no fim do apoio e dobrada para trás na fase aérea.
 */
function pernaDianteira(ombro: Ponto, dedos: Ponto, anguloMao: number) {
  const r = graus(anguloMao);
  const punhoAlvo = { x: dedos.x - OSSOS.mao * Math.cos(r), y: dedos.y - OSSOS.mao * Math.sin(r) };
  const { meio: cotovelo, ponta: punho } = cinematicaInversa(ombro, punhoAlvo, OSSOS.braco, OSSOS.antebraco, 1);
  return { ombro, cotovelo, punho, dedos: { x: punho.x + OSSOS.mao * Math.cos(r), y: punho.y + OSSOS.mao * Math.sin(r) } };
}

/** Inclinação do metatarso (graus; + = jarrete para a frente) ao longo do passo. */
function inclinacaoMetatarso(p: { noChao: boolean; s: number; w: number }): number {
  if (p.noChao) return lerp(-8, 38, Math.pow(p.s, 1.6)); // calcanhar sobe no fim do apoio
  return p.w < 0.3 ? lerp(38, 62, p.w / 0.3) : lerp(62, -10, suave((p.w - 0.3) / 0.7));
}

/** Ângulo da mão (graus; 0 = apontando para a frente, 90 = para baixo). */
function anguloMao(p: { noChao: boolean; s: number; w: number }): number {
  if (p.noChao) return lerp(40, 85, Math.pow(p.s, 2)); // o punho levanta no fim do apoio
  return p.w < 0.4 ? lerp(85, 150, p.w / 0.4) : lerp(150, 40, suave((p.w - 0.4) / 0.6)); // dobra e depois estica
}

// ───────────────────────── rabo e cabeça ─────────────────────────

/** Rabo como 3 segmentos; `base` e `curva` em graus, `ondula` balança com o tempo. */
function rabo(raiz: Ponto, base: number, curva: number, ondula: number, tempo: number, e: Esqueleto) {
  const comp = 15;
  let ang = base + Math.sin(tempo * 2.2) * ondula;
  let p = raiz;
  e['cauda0'] = raiz;
  for (let i = 1; i <= 3; i++) {
    ang += curva + Math.sin(tempo * 2.2 - i * 0.9) * ondula * 0.8;
    p = { x: p.x + comp * Math.cos(graus(ang)), y: p.y + comp * Math.sin(graus(ang)) };
    e['cauda' + i] = p;
  }
}

/** Valor escalar guardado como ponto (para entrar na interpolação). */
const escalar = (v: number): Ponto => ({ x: v, y: 0 });

// ───────────────────────── esqueleto completo ─────────────────────────

export interface EntradaEsqueleto {
  modo: ModoGato;
  /** Fase do ciclo de passos (0–1). */
  fase: number;
  /** Tempo corrido em segundos (para o rabo e o espreguiçar). */
  tempo: number;
  /** Progresso do pulo (0–1), usado quando modo = 'pulo'. */
  pulo: number;
  /** Altura do pulo em unidades do SVG. */
  alturaPulo: number;
}

export function calcularEsqueleto(ent: EntradaEsqueleto): Esqueleto {
  if (ent.modo === 'galope') return galopando(ent);
  if (ent.modo === 'andar' || ent.modo === 'trote') return emMovimento(ent, ent.modo);
  if (ent.modo === 'pulo') return pulando(ent);
  return parado(ent);
}

/** Monta o esqueleto a partir das cinturas e dos alvos das 4 patas. */
function montar(
  quadril: Ponto,
  ombro: Ponto,
  alvos: { tp: Ponto; tl: Ponto; fp: Ponto; fl: Ponto },
  angulos: { tp: number; tl: number; fp: number; fl: number },
  extras: { cernelha: number; arco: number; cabeca: Ponto; giroCabeca: number; raboBase: number; raboCurva: number; raboOndula: number; tempo: number },
): Esqueleto {
  // o quadril/ombro "de lá" ficam um pouquinho deslocados, dando profundidade
  const quadrilLonge = { x: quadril.x + 5, y: quadril.y - 1 };
  const ombroLonge = { x: ombro.x + 5, y: ombro.y - 1 };
  const e: Esqueleto = { quadril: quadril, ombro: ombro, cabeca: extras.cabeca };
  const tp = pernaTraseira(quadril, alvos.tp, angulos.tp);
  const tl = pernaTraseira(quadrilLonge, alvos.tl, angulos.tl);
  const fp = pernaDianteira(ombro, alvos.fp, angulos.fp);
  const fl = pernaDianteira(ombroLonge, alvos.fl, angulos.fl);
  for (const [pre, perna] of [['tp', tp], ['tl', tl]] as const) {
    e[pre + 'Quadril'] = perna.quadril;
    e[pre + 'Joelho'] = perna.joelho;
    e[pre + 'Jarrete'] = perna.jarrete;
    e[pre + 'Pata'] = perna.pata;
  }
  for (const [pre, perna] of [['fp', fp], ['fl', fl]] as const) {
    e[pre + 'Ombro'] = perna.ombro;
    e[pre + 'Cotovelo'] = perna.cotovelo;
    e[pre + 'Punho'] = perna.punho;
    e[pre + 'Dedos'] = perna.dedos;
  }
  e['cernelha'] = escalar(extras.cernelha);
  e['arco'] = escalar(extras.arco);
  e['giroCabeca'] = escalar(extras.giroCabeca);
  rabo({ x: quadril.x - 12, y: quadril.y - 8 }, extras.raboBase, extras.raboCurva, extras.raboOndula, extras.tempo, e);
  return e;
}

/** Andar, trote e galope. */
function emMovimento(ent: EntradaEsqueleto, nome: NomeMarcha): Esqueleto {
  const m = MARCHAS[nome];
  const t = frac(ent.fase);
  const galope = nome === 'galope';

  // Coluna: no galope encolhe (traseiras à frente) e estica (dianteiras se lançam)
  const estica = galope ? Math.cos(2 * Math.PI * (t - 0.4)) : 0; // +1 esticado, -1 encolhido
  const quadrilX = QUADRIL.x - 9 * estica;
  const ombroX = OMBRO.x + 7 * estica;

  // Fase de cada pata e posição no chão
  const [ftp, ftl, ffp, ffl] = m.fases;
  const P = {
    tp: trajetoria(frac(t - ftp), quadrilX - 2, m.apoio, m.passada, m.altura),
    tl: trajetoria(frac(t - ftl), quadrilX + 3, m.apoio, m.passada, m.altura),
    fp: trajetoria(frac(t - ffp), ombroX + 6, m.apoio, m.passada, m.altura),
    fl: trajetoria(frac(t - ffl), ombroX + 11, m.apoio, m.passada, m.altura),
  };

  // Ombro e quadril sobem quando a pata daquele lado apoia bem embaixo (meio do apoio)
  const empurrao = (a: { noChao: boolean; s: number }, b: { noChao: boolean; s: number }) =>
    Math.max(a.noChao ? Math.sin(Math.PI * a.s) : 0, b.noChao ? Math.sin(Math.PI * b.s) : 0);
  const sobeQuadril = empurrao(P.tp, P.tl);
  const sobeOmbro = empurrao(P.fp, P.fl);

  // No galope o corpo todo sobe no momento "no ar"
  const voo = galope ? 5 * Math.max(0, Math.cos(2 * Math.PI * (t - 0.9))) : 0;
  const quadril = { x: quadrilX, y: QUADRIL.y + m.sobe * (0.5 - sobeQuadril) - voo + (galope ? 3 : 0) };
  const ombro = { x: ombroX, y: OMBRO.y + m.sobe * (0.5 - sobeOmbro) - voo + (galope ? 3 : 0) };

  // Cabeça estável: acompanha só um terço do sobe-e-desce dos ombros
  const cabeca = { x: ombro.x + 24, y: 28 + (ombro.y - OMBRO.y) * 0.35 + (galope ? 6 : 0) };

  return montar(
    quadril,
    ombro,
    { tp: P.tp, tl: P.tl, fp: P.fp, fl: P.fl },
    {
      tp: inclinacaoMetatarso(P.tp),
      tl: inclinacaoMetatarso(P.tl),
      fp: anguloMao(P.fp),
      fl: anguloMao(P.fl),
    },
    {
      cernelha: 3 * sobeOmbro, // escápula da pata de apoio aparece nas costas
      arco: galope ? (estica > 0 ? 3 * estica : 11 * estica) : 0, // costas arqueiam quando encolhe
      cabeca,
      giroCabeca: galope ? 6 : 0,
      raboBase: galope ? -172 : -162,
      raboCurva: galope ? 4 : 15,
      raboOndula: galope ? 4 : 6,
      tempo: ent.tempo,
    },
  );
}

// ───────────────────────── galope (quadros-chave) ─────────────────────────

/**
 * Quadro-chave do galope: posição da pata relativa à cintura (quadril ou ombro).
 * `chao` = pata apoiada (y vira o chão). `ang` = ângulo do pé/mão.
 */
interface ChavePata { t: number; x: number; y: number; chao: boolean; ang: number }

/**
 * Galope rotatório de felino, em quadros-chave (t = fração do ciclo):
 * 0,00 traseiras pousam à frente, sob a barriga
 * 0,20 traseiras empurram o chão para trás
 * 0,32 voo ESTICADO: dianteiras lá na frente, traseiras lá atrás
 * 0,45 dianteiras pousam
 * 0,65 dianteiras empurram para trás
 * 0,85 voo ENCOLHIDO: as quatro patas cruzadas sob o corpo, costas arqueadas
 */
const GALOPE_TRASEIRA: ChavePata[] = [
  { t: 0, x: 22, y: 0, chao: true, ang: -6 },
  { t: 0.2, x: -30, y: 0, chao: true, ang: 50 },
  { t: 0.32, x: -44, y: 34, chao: false, ang: 75 },
  { t: 0.5, x: -18, y: 26, chao: false, ang: 70 },
  { t: 0.7, x: 12, y: 30, chao: false, ang: 20 },
  { t: 0.85, x: 30, y: 34, chao: false, ang: -10 },
  { t: 1, x: 22, y: 0, chao: true, ang: -6 },
];
const GALOPE_DIANTEIRA: ChavePata[] = [
  { t: 0, x: -26, y: 26, chao: false, ang: 150 },
  { t: 0.2, x: 14, y: 22, chao: false, ang: 60 },
  { t: 0.32, x: 44, y: 30, chao: false, ang: 15 },
  { t: 0.45, x: 30, y: 0, chao: true, ang: 40 },
  { t: 0.65, x: -18, y: 0, chao: true, ang: 88 },
  { t: 0.85, x: -30, y: 24, chao: false, ang: 150 },
  { t: 1, x: -26, y: 26, chao: false, ang: 150 },
];
/** Coluna: +1 esticada, -1 encolhida (mesmos tempos). */
const GALOPE_COLUNA = [
  { t: 0, v: -0.5 }, { t: 0.2, v: 0.3 }, { t: 0.32, v: 1 }, { t: 0.45, v: 0.5 },
  { t: 0.65, v: -0.3 }, { t: 0.85, v: -1 }, { t: 1, v: -0.5 },
];

/** Interpola uma pata entre os quadros-chave (no chão, em linha reta: a pata não escorrega). */
function pataGalope(chaves: ChavePata[], t: number, cintura: Ponto) {
  let i = 0;
  while (i < chaves.length - 2 && t >= chaves[i + 1].t) i++;
  const a = chaves[i];
  const b = chaves[i + 1];
  const k = (t - a.t) / (b.t - a.t);
  const apoio = a.chao && b.chao;
  const m = apoio ? k : suave(k);
  const x = cintura.x + lerp(a.x, b.x, m);
  const y = apoio ? CHAO : lerp(a.chao ? CHAO : cintura.y + a.y, b.chao ? CHAO : cintura.y + b.y, m);
  return { ponto: { x, y }, ang: lerp(a.ang, b.ang, m) };
}

function galopando(ent: EntradaEsqueleto): Esqueleto {
  const m = MARCHAS.galope;
  const t = frac(ent.fase);
  // coluna
  let j = 0;
  while (j < GALOPE_COLUNA.length - 2 && t >= GALOPE_COLUNA[j + 1].t) j++;
  const c0 = GALOPE_COLUNA[j];
  const c1 = GALOPE_COLUNA[j + 1];
  const estica = lerp(c0.v, c1.v, suave((t - c0.t) / (c1.t - c0.t)));

  // corpo sobe nos dois voos (esticado em 0,32 e encolhido em 0,85)
  const voo = 5 * Math.exp(-Math.pow((t - 0.32) / 0.08, 2)) + 6 * Math.exp(-Math.pow((t - 0.85) / 0.09, 2));
  const quadril = { x: QUADRIL.x - 9 * estica, y: QUADRIL.y + 4 - voo + 3 * Math.max(0, -estica) };
  const ombro = { x: OMBRO.x + 7 * estica, y: OMBRO.y + 4 - voo };

  const tp = pataGalope(GALOPE_TRASEIRA, t, quadril);
  const tl = pataGalope(GALOPE_TRASEIRA, frac(t - (m.fases[1] - m.fases[0])), { x: quadril.x + 5, y: quadril.y });
  const fp = pataGalope(GALOPE_DIANTEIRA, t, ombro);
  const fl = pataGalope(GALOPE_DIANTEIRA, frac(t - (m.fases[3] - m.fases[2])), { x: ombro.x + 5, y: ombro.y });

  return montar(
    quadril,
    ombro,
    { tp: tp.ponto, tl: tl.ponto, fp: fp.ponto, fl: fl.ponto },
    { tp: tp.ang, tl: tl.ang, fp: fp.ang, fl: fl.ang },
    {
      cernelha: 2,
      arco: estica > 0 ? 3 * estica : 12 * estica, // arqueia (valor negativo) quando encolhe
      cabeca: { x: ombro.x + 24, y: 34 + (ombro.y - OMBRO.y) * 0.3 },
      giroCabeca: 8,
      raboBase: -174 + 6 * estica,
      raboCurva: 3,
      raboOndula: 3,
      tempo: ent.tempo,
    },
  );
}

/** Em pé parado, agachado (espreitando) ou espreguiçando. */
function parado(ent: EntradaEsqueleto): Esqueleto {
  let quadril = { ...QUADRIL };
  let ombro = { ...OMBRO };
  let cabeca = { x: OMBRO.x + 24, y: 28 };
  const alvos = {
    tp: { x: QUADRIL.x - 4, y: CHAO },
    tl: { x: QUADRIL.x + 5, y: CHAO },
    fp: { x: OMBRO.x + 4, y: CHAO },
    fl: { x: OMBRO.x + 12, y: CHAO },
  };
  const angulos = { tp: -6, tl: -4, fp: 45, fl: 45 };
  let raboBase = -158;
  let raboCurva = 17;
  let giroCabeca = 0;
  let arco = 0;

  if (ent.modo === 'agachado') {
    // Barriga perto do chão, ombros acima das costas, cabeça baixa e rabo esticado
    quadril = { x: QUADRIL.x + 4, y: QUADRIL.y + 14 };
    ombro = { x: OMBRO.x, y: OMBRO.y + 16 };
    cabeca = { x: OMBRO.x + 26, y: 46 };
    alvos.tp.x += 8;
    alvos.tl.x += 10;
    alvos.fp.x += 10;
    alvos.fl.x += 16;
    angulos.tp = angulos.tl = 22;
    angulos.fp = angulos.fl = 20;
    raboBase = -176;
    raboCurva = 6;
    arco = 2;
  }

  if (ent.modo === 'espreguicando') {
    // vai e volta a cada 3,2 s: frente desce, patas da frente esticam, bumbum para cima
    const e = suave(0.5 - 0.5 * Math.cos((ent.tempo * 2 * Math.PI) / 3.2));
    ombro = { x: OMBRO.x + 6 * e, y: OMBRO.y + 26 * e };
    quadril = { x: QUADRIL.x + 2 * e, y: QUADRIL.y - 3 * e };
    cabeca = { x: OMBRO.x + 30 * e + 24 * (1 - e), y: 28 + 30 * e };
    alvos.fp.x += 30 * e;
    alvos.fl.x += 34 * e;
    angulos.fp = angulos.fl = 45 - 40 * e;
    raboBase = -130 + 20 * e;
    giroCabeca = 10 * e;
    arco = 8 * e; // costas afundam no meio
  }

  return montar(quadril, ombro, alvos, angulos, {
    cernelha: ent.modo === 'agachado' ? 6 : 1,
    arco,
    cabeca,
    giroCabeca,
    raboBase,
    raboCurva,
    raboOndula: 5,
    tempo: ent.tempo,
  });
}

/**
 * Pulo completo em 5 etapas, comandado por `pulo` (0–1):
 *  0,00–0,25 agacha | 0,25–0,42 impulso | 0,42–0,78 voo | 0,78–0,90 aterrissa | 0,90–1 amortece
 * O deslocamento para a frente é feito por quem usa o gato (só durante o voo).
 */
function pulando(ent: EntradaEsqueleto): Esqueleto {
  const p = limitar(ent.pulo, 0, 1);
  const H = ent.alturaPulo;
  let dy = 0; // deslocamento vertical do corpo
  let incl = 0; // inclinação do corpo (graus; + = nariz para baixo)
  let agacha = 0;
  // posições das patas relativas às cinturas (antes de girar o corpo)
  let tras = { x: -2, y: 50 };
  let frente = { x: 6, y: 46 };
  let noChaoTras = true;
  let noChaoFrente = true;
  let angTras = -6;
  let angFrente = 45;

  if (p < 0.25) {
    agacha = suave(p / 0.25);
    tras = { x: 4, y: 50 - 12 * agacha };
    frente = { x: 4, y: 46 - 14 * agacha };
    angTras = 20 * agacha;
  } else if (p < 0.42) {
    const k = suave((p - 0.25) / 0.17);
    agacha = 1 - k;
    dy = -10 * k;
    incl = -16 * k; // nariz para cima
    tras = { x: lerp(4, -14, k), y: 52 }; // traseiras esticam empurrando o chão
    noChaoTras = true;
    noChaoFrente = false;
    frente = { x: lerp(4, 22, k), y: lerp(32, 22, k) }; // dianteiras sobem e vão à frente
    angTras = lerp(20, 60, k);
    angFrente = lerp(45, 10, k);
  } else if (p < 0.78) {
    const w = (p - 0.42) / 0.36;
    dy = -10 * (1 - w) - H * Math.sin(Math.PI * w);
    incl = lerp(-16, 14, w);
    noChaoTras = noChaoFrente = false;
    tras = { x: lerp(-30, 4, suave(w)), y: lerp(34, 30, w) }; // traseiras: esticadas atrás → recolhem
    frente = { x: lerp(26, 18, w), y: lerp(22, 40, w) }; // dianteiras se preparam para pousar
    angTras = lerp(70, 10, w);
    angFrente = lerp(10, 70, w);
  } else if (p < 0.9) {
    const q = suave((p - 0.78) / 0.12);
    incl = lerp(14, 4, q);
    agacha = 0.6 * q;
    frente = { x: 16, y: 46 - 8 * agacha };
    tras = { x: lerp(4, 6, q), y: lerp(30, 50, q) - 8 * agacha };
    noChaoTras = q > 0.95;
    angFrente = 60;
    angTras = 10;
  } else {
    const r = suave((p - 0.9) / 0.1);
    agacha = 0.6 * (1 - r);
    incl = 4 * (1 - r);
    frente = { x: lerp(16, 6, r), y: 46 - 8 * agacha };
    tras = { x: lerp(6, -2, r), y: 50 - 8 * agacha };
    angFrente = lerp(60, 45, r);
    angTras = lerp(10, -6, r);
  }

  const centro = { x: 80, y: 52 };
  const quadril = girar({ x: QUADRIL.x, y: QUADRIL.y + 12 * agacha + dy }, { x: centro.x, y: centro.y + dy }, incl);
  const ombro = girar({ x: OMBRO.x, y: OMBRO.y + 12 * agacha + dy }, { x: centro.x, y: centro.y + dy }, incl);
  const alvo = (base: Ponto, rel: Ponto, chao: boolean, extra: number): Ponto =>
    chao ? { x: base.x + rel.x + extra, y: CHAO } : { x: base.x + rel.x + extra, y: base.y + rel.y };

  return montar(
    quadril,
    ombro,
    {
      tp: alvo(quadril, tras, noChaoTras, 0),
      tl: alvo({ x: quadril.x + 5, y: quadril.y - 1 }, tras, noChaoTras, -3),
      fp: alvo(ombro, frente, noChaoFrente || p >= 0.78, 0),
      fl: alvo({ x: ombro.x + 5, y: ombro.y - 1 }, frente, noChaoFrente || p >= 0.78, 3),
    },
    { tp: angTras, tl: angTras + 6, fp: angFrente, fl: angFrente - 6 },
    {
      cernelha: 2,
      arco: p > 0.42 && p < 0.78 ? -3 : 3 * agacha,
      cabeca: girar({ x: OMBRO.x + 24, y: 28 + 10 * agacha + dy }, { x: centro.x, y: centro.y + dy }, incl * 0.5),
      giroCabeca: incl * 0.4,
      raboBase: p > 0.42 && p < 0.78 ? -175 : -150,
      raboCurva: p > 0.42 && p < 0.78 ? -4 : 14,
      raboOndula: 3,
      tempo: ent.tempo,
    },
  );
}

/** Mistura dois esqueletos (para trocar de pose sem "teletransporte"). */
export function misturar(a: Esqueleto, b: Esqueleto, t: number): Esqueleto {
  const r: Esqueleto = {};
  for (const k of Object.keys(b)) {
    const pa = a[k] ?? b[k];
    r[k] = { x: lerp(pa.x, b[k].x, t), y: lerp(pa.y, b[k].y, t) };
  }
  return r;
}
