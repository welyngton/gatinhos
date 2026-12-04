import { Component, computed, input, signal } from '@angular/core';
import { NomePelagem, ajustarCor, ehCorEscura, montarPelagem, novoIdSvg } from './cores';
import { criarLoop } from './animacao';
import { Esqueleto, MARCHAS, ModoGato, Ponto, calcularEsqueleto, misturar, passadaPorTamanho } from './esqueleto-gato';

/** Tipo de passada: `andar`, `trote` (pares diagonais) ou `galope` (corrida, com a coluna dobrando). */
export type Marcha = 'andar' | 'trote' | 'galope';
/** Postura quando não está andando. */
export type PosePerfil = 'em-pe' | 'agachado' | 'saltando' | 'espreguicando';

/**
 * Converte uma velocidade em pixels/segundo no multiplicador de passadas
 * (input `velocidade`), para as patas ficarem paradas no chão enquanto
 * o corpo passa por cima delas — sem "patinar".
 */
export function ritmoDasPatas(pxPorSegundo: number, tamanho: number, marcha: Marcha = 'andar'): number {
  return Math.max(pxPorSegundo / (passadaPorTamanho(marcha) * tamanho), 0.2);
}

/** Escolhe a marcha natural para uma velocidade (px/s) e um tamanho de gato. */
export function marchaPara(pxPorSegundo: number, tamanho: number): Marcha {
  const corposPorSegundo = pxPorSegundo / tamanho;
  return corposPorSegundo < 0.8 ? 'andar' : corposPorSegundo < 2.2 ? 'trote' : 'galope';
}

const f = (n: number) => n.toFixed(1);
const ponto = (p: Ponto) => `${f(p.x)} ${f(p.y)}`;
const linha = (...pts: Ponto[]) => 'M' + pts.map(ponto).join('L');

/**
 * 🐈 Gatinho de PERFIL (olhando para a direita), desenhado em SVG e
 * animado por um ESQUELETO de verdade (veja `esqueleto-gato.ts`).
 *
 * - Cada perna tem 3 partes (coxa, canela e pé / braço, antebraço e mão)
 *   calculadas por cinemática inversa: as patas ficam PARADAS NO CHÃO
 *   enquanto apoiam o peso, e o corpo passa por cima delas.
 * - Andar em sequência lateral, trote em diagonal e galope com a coluna
 *   encolhendo e esticando.
 * - Ombros e quadril sobem e descem, as escápulas aparecem nas costas,
 *   a cabeça fica estável e o rabo ondula.
 * - Pulo completo: agacha, impulsiona, voa, pousa com as dianteiras e amortece.
 *
 * Uso:
 * ```html
 * <app-gato-perfil pelagem="frajola" [andando]="true" />
 * <app-gato-perfil pelagem="laranja" marcha="galope" [andando]="true" />
 * <app-gato-perfil pelagem="preto" [pulo]="progresso" [alturaPulo]="60" />
 * ```
 */
@Component({
  selector: 'app-gato-perfil',
  template: `
    <svg viewBox="0 0 160 104" [attr.width]="tamanho()" [attr.height]="tamanho() * 0.65" aria-hidden="true">
      <defs>
        <!-- Contorno: "engorda" a silhueta inteira e pinta por baixo (sem linhas internas) -->
        <filter [attr.id]="idContorno" filterUnits="userSpaceOnUse" x="-60" y="-120" width="300" height="240">
          <feMorphology in="SourceAlpha" operator="dilate" radius="1.4" result="grosso" />
          <feFlood [attr.flood-color]="p().contorno" />
          <feComposite in2="grosso" operator="in" result="borda" />
          <feMerge><feMergeNode in="borda" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <clipPath [attr.id]="idCorpo"><path [attr.d]="d().tronco" /></clipPath>
      </defs>

      <g [attr.filter]="'url(#' + idContorno + ')'">
        <!-- RABO -->
        <path [attr.d]="d().rabo" [attr.stroke]="p().cor" stroke-width="6.5" />
        @if (p().padrao === 'rajado') {
          <path [attr.d]="d().rabo" [attr.stroke]="p().detalhe" stroke-width="6.5" stroke-dasharray="3 5" stroke-linecap="butt" />
        }

        <!-- PATAS DO LADO DE LÁ (tom diferente, atrás do corpo) -->
        <g [attr.stroke]="corLonge()">
          <path [attr.d]="d().tl.coxa" stroke-width="14" />
          <path [attr.d]="d().tl.canela" stroke-width="7.5" />
          <path [attr.d]="d().tl.pe" [attr.stroke]="peLonge()" stroke-width="6" />
          <path [attr.d]="d().fl.braco" stroke-width="12" />
          <path [attr.d]="d().fl.antebraco" stroke-width="7.5" />
          <path [attr.d]="d().fl.mao" [attr.stroke]="peLonge()" stroke-width="7" />
        </g>

        <!-- TRONCO (o formato muda com quadril, ombros, escápulas e coluna) -->
        <path class="cheio" [attr.d]="d().tronco" [attr.fill]="p().cor" />
        <g [attr.clip-path]="'url(#' + idCorpo + ')'">
          @if (p().padrao === 'rajado') {
            <path [attr.d]="d().listras" [attr.stroke]="p().detalhe" stroke-width="4" />
          }
          @if (p().padrao === 'frajola') {
            <path class="cheio" [attr.d]="d().peito" [attr.fill]="p().detalhe" />
          }
        </g>

        <!-- PESCOÇO E CABEÇA -->
        <path [attr.d]="d().pescoco" [attr.stroke]="p().cor" stroke-width="18" />
        @if (p().padrao === 'frajola') {
          <path [attr.d]="d().babador" [attr.stroke]="p().detalhe" stroke-width="7" />
        }
        <g [attr.transform]="d().cabeca">
          <polygon points="133,16 140,3 144,18" [attr.fill]="corLonge()" />
          <ellipse cx="134" cy="26" rx="13" ry="11.5" [attr.fill]="p().cor" />
          <ellipse cx="145" cy="30" rx="7.5" ry="5.8" [attr.fill]="p().cor" />
          <polygon points="122,19 125,4 134,15" [attr.fill]="p().cor" />
          <polygon points="125.5,15 126.5,8.5 131,14" [attr.fill]="p().nariz" opacity=".55" />
          @if (p().padrao === 'rajado') {
            <path d="M128 16 L130 22 M133 14 L134 20 M138 15 L137 20 M124 27 L131 28" [attr.stroke]="p().detalhe" stroke-width="2" />
          }
          @if (p().padrao === 'frajola') {
            <ellipse cx="146" cy="32.5" rx="6.5" ry="4.2" [attr.fill]="p().detalhe" />
          }
          <g class="olho">
            <ellipse cx="141" cy="23.5" rx="3" ry="3.2" [attr.fill]="p().olhos" />
            <ellipse cx="141.8" cy="23.5" rx="1" ry="2.7" fill="#111" />
            <circle cx="142.6" cy="22.3" r=".8" fill="#fff" />
          </g>
          <path class="cheio" d="M151 27.6 L154 27.2 L153.2 30 Z" [attr.fill]="p().nariz" />
          <path d="M153 30.2 Q151 33.3 147.5 32.7" [attr.stroke]="p().contorno" stroke-width=".8" />
          <path d="M146 30 L160 27 M146 31.5 L160 32.5 M146 33 L158 37" [attr.stroke]="corBigode()" stroke-width=".6" />
        </g>

        <!-- PATAS DO LADO DE CÁ -->
        <g [attr.stroke]="p().cor">
          <path [attr.d]="d().tp.coxa" stroke-width="15" />
          @if (p().padrao === 'rajado') {
            <path [attr.d]="d().tp.coxa" [attr.stroke]="p().detalhe" stroke-width="15" stroke-dasharray="2.5 6" stroke-linecap="butt" opacity=".55" />
          }
          <path [attr.d]="d().tp.canela" stroke-width="8" />
          <path [attr.d]="d().tp.pe" [attr.stroke]="pePerto()" stroke-width="6.5" />
          <path [attr.d]="d().fp.braco" stroke-width="12.5" />
          <path [attr.d]="d().fp.antebraco" stroke-width="8" />
          @if (p().padrao === 'rajado') {
            <path [attr.d]="d().fp.antebraco" [attr.stroke]="p().detalhe" stroke-width="8" stroke-dasharray="2 7" stroke-linecap="butt" opacity=".55" />
          }
          <path [attr.d]="d().fp.mao" [attr.stroke]="pePerto()" stroke-width="7.5" />
        </g>
      </g>
    </svg>
  `,
  styles: `
    :host { display: inline-block; line-height: 0; }
    svg { overflow: visible; }
    path { stroke-linecap: round; stroke-linejoin: round; }
    path:not(.cheio) { fill: none; }
    path.cheio { stroke: none; }
    .olho { transform-box: fill-box; transform-origin: center; animation: piscar 5s infinite; }
    @keyframes piscar { 0%, 94%, 100% { transform: scaleY(1); } 97% { transform: scaleY(.1); } }
  `,
})
export class GatoPerfil {
  /** Pelagem pronta: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('laranja');
  /** Cor do pelo personalizada (vazio = cor da pelagem escolhida). */
  readonly cor = input('');
  /** Cor das listras/manchas personalizada (vazio = da pelagem). */
  readonly corDetalhe = input('');
  /** Cor dos olhos personalizada (vazio = da pelagem). */
  readonly corOlhos = input('');
  /** Largura do desenho em pixels. A altura é 65% da largura. */
  readonly tamanho = input(110);
  /** Se `true`, o gato faz o ciclo de passos da `marcha`. */
  readonly andando = input(false);
  /** Tipo de passada: `andar`, `trote` ou `galope`. */
  readonly marcha = input<Marcha>('andar');
  /** Multiplicador da velocidade das passadas (use `ritmoDasPatas()` para casar com o deslocamento). */
  readonly velocidade = input(1);
  /** Postura quando parado: `em-pe`, `agachado`, `saltando` ou `espreguicando`. */
  readonly pose = input<PosePerfil>('em-pe');
  /** Progresso de um pulo, de 0 a 1 (agacha → impulso → voo → pouso). Negativo = sem pulo. */
  readonly pulo = input(-1);
  /** Altura do pulo em pixels. */
  readonly alturaPulo = input(50);

  protected readonly idContorno = novoIdSvg('contorno');
  protected readonly idCorpo = novoIdSvg('corpo');

  protected readonly p = computed(() => montarPelagem(this.pelagem(), this.cor(), this.corDetalhe(), this.corOlhos()));
  /** Patas do lado de lá num tom diferente, para dar profundidade. */
  protected readonly corLonge = computed(() => ajustarCor(this.p().cor, ehCorEscura(this.p().cor) ? 1.5 : 0.84));
  /** "Meias" brancas no frajola. */
  protected readonly pePerto = computed(() => (this.p().padrao === 'frajola' ? this.p().detalhe : this.p().cor));
  protected readonly peLonge = computed(() => (this.p().padrao === 'frajola' ? ajustarCor(this.p().detalhe, 0.85) : this.corLonge()));
  protected readonly corBigode = computed(() => (ehCorEscura(this.p().cor) ? '#d9d4e0' : this.p().contorno));

  /** Esqueleto do quadro atual. */
  private readonly esqueleto = signal<Esqueleto>(calcularEsqueleto({ modo: 'parado', fase: 0, tempo: 0, pulo: 0, alturaPulo: 0 }));

  /** Transforma o esqueleto nos caminhos SVG do desenho. */
  protected readonly d = computed(() => desenhar(this.esqueleto()));

  constructor() {
    let fase = Math.random(); // cada gato começa num ponto diferente do passo
    let tempo = Math.random() * 10;
    let modoAnterior: ModoGato | null = null;
    let inicioMistura: Esqueleto | null = null;
    let mistura = 1;

    criarLoop((dt) => {
      const modo = this.modoAtual();
      tempo += dt;
      if (modo === 'andar' || modo === 'trote' || modo === 'galope') {
        fase += (dt * this.velocidade()) / MARCHAS[modo].ciclo;
      }

      // Trocou de modo? Mistura a pose antiga com a nova por ~0,2 s
      if (modoAnterior !== null && modo !== modoAnterior) {
        inicioMistura = this.esqueleto();
        mistura = 0;
      }
      modoAnterior = modo;

      const pulo = this.pulo() >= 0 ? this.pulo() : 0.55; // pose "saltando" = meio do voo
      let novo = calcularEsqueleto({ modo, fase, tempo, pulo, alturaPulo: (this.alturaPulo() * 160) / this.tamanho() });
      if (mistura < 1 && inicioMistura) {
        mistura = Math.min(1, mistura + dt / 0.2);
        novo = misturar(inicioMistura, novo, mistura * mistura * (3 - 2 * mistura));
      }
      this.esqueleto.set(novo);
    });
  }

  /** Decide o modo do esqueleto a partir dos inputs. */
  private modoAtual(): ModoGato {
    if (this.pulo() >= 0 || this.pose() === 'saltando') return 'pulo';
    if (this.pose() === 'agachado') return 'agachado';
    if (this.pose() === 'espreguicando') return 'espreguicando';
    return this.andando() ? this.marcha() : 'parado';
  }
}

/** Gera todos os caminhos SVG a partir dos pontos do esqueleto. */
function desenhar(e: Esqueleto) {
  const Q = e['quadril'];
  const O = e['ombro'];
  const b = e['cernelha'].x; // escápula aparecendo nas costas
  const a = e['arco'].x; // coluna (+ = afunda, - = arqueia)
  const meioX = (Q.x + O.x) / 2;
  const costasY = (Q.y + O.y) / 2 - 15 + a;
  const barrigaY = Math.max(Q.y, O.y) + 12 + a * 0.4;

  // Tronco: anca arredondada atrás, costas, escápula, peito e barriga
  const tronco =
    `M${f(Q.x - 5)} ${f(Q.y + 11)}` +
    `C${f(Q.x - 17)} ${f(Q.y + 8)} ${f(Q.x - 17)} ${f(Q.y - 12)} ${f(Q.x - 4)} ${f(Q.y - 13)}` +
    `C${f(Q.x + 12)} ${f(Q.y - 15 + a)} ${f(meioX)} ${f(costasY)} ${f(O.x - 9)} ${f(O.y - 15 + a * 0.3)}` +
    `C${f(O.x - 4)} ${f(O.y - 17 - b)} ${f(O.x + 3)} ${f(O.y - 18 - b)} ${f(O.x + 9)} ${f(O.y - 14)}` +
    `C${f(O.x + 18)} ${f(O.y - 8)} ${f(O.x + 20)} ${f(O.y + 6)} ${f(O.x + 12)} ${f(O.y + 11)}` +
    `C${f(O.x + 2)} ${f(O.y + 14)} ${f(meioX + 12)} ${f(barrigaY)} ${f(meioX - 4)} ${f(barrigaY - 1)}` +
    `C${f(Q.x + 18)} ${f(Q.y + 13)} ${f(Q.x + 6)} ${f(Q.y + 13)} ${f(Q.x - 5)} ${f(Q.y + 11)}Z`;

  // Listras (rajado): faixas curvas das costas até o meio do flanco
  let listras = '';
  for (let i = 0; i < 6; i++) {
    const x = Q.x + 2 + ((O.x - 10 - Q.x) * i) / 5;
    const y = Q.y + ((O.y - Q.y) * i) / 5 - 18 + a;
    listras += `M${f(x)} ${f(y)}q-3 9 1 17`;
  }

  // Peito e barriga brancos (frajola)
  const peito =
    `M${f(O.x + 22)} ${f(O.y - 8)}C${f(O.x + 8)} ${f(O.y - 2)} ${f(O.x + 2)} ${f(O.y + 6)} ${f(O.x - 6)} ${f(O.y + 16)}` +
    `L${f(O.x + 24)} ${f(O.y + 20)}Z`;

  const C = e['cabeca'];
  const pescoco = linha({ x: O.x + 4, y: O.y - 9 }, { x: C.x - 9, y: C.y + 4 });
  const babador = linha({ x: O.x + 12, y: O.y - 3 }, { x: C.x - 3, y: C.y + 7 });
  // A cabeça é desenhada com centro em (134, 26): só movemos e giramos o grupo
  const cabeca = `translate(${f(C.x - 134)} ${f(C.y - 26)}) rotate(${f(e['giroCabeca'].x)} 128 30)`;

  const [c0, c1, c2, c3] = [e['cauda0'], e['cauda1'], e['cauda2'], e['cauda3']];
  const rabo = `M${ponto(c0)}C${ponto(c1)} ${ponto(c2)} ${ponto(c3)}`;

  const traseira = (pre: string) => {
    const pata = e[pre + 'Pata'];
    return {
      coxa: linha(e[pre + 'Quadril'], e[pre + 'Joelho']),
      canela: linha(e[pre + 'Joelho'], e[pre + 'Jarrete']),
      pe: linha(e[pre + 'Jarrete'], pata, { x: pata.x + 3, y: pata.y }), // pé + dedinhos
    };
  };
  const dianteira = (pre: string) => {
    const ombro = e[pre + 'Ombro'];
    return {
      // escápula (acima do ombro) + braço até o cotovelo
      braco: linha({ x: ombro.x - 5, y: ombro.y - 13 }, ombro, e[pre + 'Cotovelo']),
      antebraco: linha(e[pre + 'Cotovelo'], e[pre + 'Punho']),
      mao: linha(e[pre + 'Punho'], e[pre + 'Dedos']),
    };
  };

  return { tronco, listras, peito, pescoco, babador, cabeca, rabo, tp: traseira('tp'), tl: traseira('tl'), fp: dianteira('fp'), fl: dianteira('fl') };
}
