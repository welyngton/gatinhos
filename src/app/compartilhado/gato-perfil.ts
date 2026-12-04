import { Component, computed, input } from '@angular/core';
import { NomePelagem } from './cores';
import { MiniGato } from './mini-gato';
import { AcaoMini } from './pixel-gato';

/** Tipo de passada: `andar`, `trote` (pares diagonais) ou `galope` (corrida). */
export type Marcha = 'andar' | 'trote' | 'galope';
/** Postura quando não está andando. */
export type PosePerfil = 'em-pe' | 'agachado' | 'saltando' | 'espreguicando';

/**
 * Quantos "corpos" (larguras do sprite) o gato anda por segundo em cada
 * marcha, com `velocidade = 1`. Vem do tamanho da passada no sprite.
 */
const CORPOS_POR_SEGUNDO: Record<Marcha, number> = { andar: 0.34, trote: 0.87, galope: 2.3 };

/**
 * Converte uma velocidade em pixels/segundo no multiplicador de passadas
 * (input `velocidade`), para as patas acompanharem o chão sem "patinar".
 */
export function ritmoDasPatas(pxPorSegundo: number, tamanho: number, marcha: Marcha = 'andar'): number {
  return Math.max(pxPorSegundo / (CORPOS_POR_SEGUNDO[marcha] * tamanho), 0.2);
}

/** Escolhe a marcha natural para uma velocidade (px/s) e um tamanho de gato. */
export function marchaPara(pxPorSegundo: number, tamanho: number): Marcha {
  const corposPorSegundo = pxPorSegundo / tamanho;
  return corposPorSegundo < 0.7 ? 'andar' : corposPorSegundo < 1.7 ? 'trote' : 'galope';
}

const ACAO_DA_MARCHA: Record<Marcha, AcaoMini> = { andar: 'andar', trote: 'trotar', galope: 'correr' };
const ACAO_DA_POSE: Record<PosePerfil, AcaoMini> = { 'em-pe': 'parado', agachado: 'espreitar', saltando: 'pular', espreguicando: 'espreguicar' };

/**
 * 🐈 Gatinho de PERFIL (olhando para a direita), usado em todas as
 * animações em que o gato anda, corre ou pula.
 *
 * Por baixo ele é um `app-mini-gato` (sprite em pixel art): aqui só
 * escolhemos a ação certa a partir de `andando`, `marcha`, `pose` e `pulo`.
 */
@Component({
  selector: 'app-gato-perfil',
  imports: [MiniGato],
  template: `
    <div class="corpo" [style.transform]="'translateY(' + -subida() + 'px)'">
      <app-mini-gato
        [acao]="acao()" [quadro]="quadro()" [velocidade]="velocidade()" [tamanho]="tamanho()"
        [pelagem]="pelagem()" [cor]="cor()" [corDetalhe]="corDetalhe()" [corOlhos]="corOlhos()"
      />
    </div>
  `,
  styles: `
    :host { display: inline-block; line-height: 0; }
  `,
})
export class GatoPerfil {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('laranja');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Cor personalizada das listras / manchas. */
  readonly corDetalhe = input('');
  /** Cor personalizada dos olhos. */
  readonly corOlhos = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(110);
  /** Se `true`, as patinhas se movem. */
  readonly andando = input(false);
  /** Tipo de passada quando `andando`: `andar`, `trote` ou `galope`. */
  readonly marcha = input<Marcha>('andar');
  /** Multiplicador da velocidade das passadas (use `ritmoDasPatas()` para casar com o deslocamento). */
  readonly velocidade = input(1);
  /** Postura quando parado: `em-pe`, `agachado`, `saltando` ou `espreguicando`. */
  readonly pose = input<PosePerfil>('em-pe');
  /** Progresso de um pulo, de 0 a 1 (agacha → impulso → voo → pouso). Negativo = sem pulo. */
  readonly pulo = input(-1);
  /** Altura do pulo em pixels. */
  readonly alturaPulo = input(50);

  protected readonly acao = computed<AcaoMini>(() => {
    if (this.pulo() >= 0) return 'pular';
    return this.andando() ? ACAO_DA_MARCHA[this.marcha()] : ACAO_DA_POSE[this.pose()];
  });

  /** No pulo, o quadro vem do progresso; nos outros casos o sprite anima sozinho. */
  protected readonly quadro = computed(() => {
    if (this.pulo() >= 0) return Math.min(7, Math.floor(this.pulo() * 8));
    return this.pose() === 'saltando' && !this.andando() ? 4 : -1;
  });

  /** Subida do corpo no pulo: arco de parábola durante o voo. */
  protected readonly subida = computed(() => {
    const p = this.pulo();
    if (p < 0) return 0;
    const voo = Math.min(Math.max((p - 0.25) / 0.5, 0), 1);
    return this.alturaPulo() * 4 * voo * (1 - voo);
  });
}
