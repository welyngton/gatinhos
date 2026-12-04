import { Component, ElementRef, afterNextRender, computed, inject, input, signal } from '@angular/core';
import { GatoPerfil, Marcha, ritmoDasPatas } from '../compartilhado/gato-perfil';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🚶 Gatinho atravessando a caixa de um lado ao outro, sem parar.
 *
 * - A travessia é feita só com CSS (`@keyframes`).
 * - A duração é calculada a partir da largura da caixa e da `velocidade`
 *   (px/s), e o ritmo das patas é ajustado com `ritmoDasPatas()` para que
 *   as patinhas acompanhem o chão sem "patinar".
 */
@Component({
  selector: 'app-gato-correndo',
  imports: [GatoPerfil],
  template: `
    <div
      class="pista"
      [class.esquerda]="direcao() === 'esquerda'"
      [style.--duracao]="duracao() + 's'"
      [style.--tamanho]="tamanho() + 'px'"
    >
      <app-gato-perfil
        [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()"
        [andando]="true" [marcha]="marcha()" [velocidade]="ritmo()"
      />
    </div>
  `,
  styles: `
    :host { display: block; width: 100%; height: 100%; position: relative; overflow: hidden; }
    .pista { position: absolute; bottom: 8px; animation: atravessar var(--duracao) linear infinite; }
    /* Indo para a esquerda: espelha o desenho e inverte a animação */
    .pista.esquerda { animation-direction: reverse; }
    .pista.esquerda app-gato-perfil { transform: scaleX(-1); }
    @keyframes atravessar {
      from { left: calc(var(--tamanho) * -1); }
      to { left: 100%; }
    }
  `,
})
export class GatoCorrendo {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('laranja');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Velocidade em pixels por segundo. */
  readonly velocidade = input(60);
  /** Tipo de passada: `andar` (calmo) ou `trote` (apressado). */
  readonly marcha = input<Marcha>('andar');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(110);
  /** Sentido da caminhada. */
  readonly direcao = input<'direita' | 'esquerda'>('direita');

  private readonly host = inject(ElementRef).nativeElement as HTMLElement;
  /** Largura da caixa, medida depois que ela aparece na tela. */
  private readonly largura = signal(400);

  protected readonly duracao = computed(() => (this.largura() + this.tamanho()) / this.velocidade());
  protected readonly ritmo = computed(() => ritmoDasPatas(this.velocidade(), this.tamanho(), this.marcha()));

  constructor() {
    afterNextRender(() => this.largura.set(this.host.clientWidth || 400));
  }
}
