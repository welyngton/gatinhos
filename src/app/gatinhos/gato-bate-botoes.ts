import { Component, DestroyRef, ElementRef, computed, inject, input, signal, viewChildren } from '@angular/core';
import { GatoPerfil, marchaPara, ritmoDasPatas } from '../compartilhado/gato-perfil';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 💥 Gatinho atrapalhado que corre até um botão ALEATÓRIO, dá uma
 * cabeçada nele (o botão treme) e parte para o próximo.
 *
 * Ciclo:
 * 1. Sorteia um botão diferente do atual.
 * 2. Calcula a posição ao lado do botão e manda o gato para lá
 *    (uma `transition` de CSS faz a corrida; a duração depende da distância).
 * 3. Ao chegar, marca o botão como "batido" por um instante e repete.
 *
 * Clicar num botão também chama o gatinho até ele.
 */
@Component({
  selector: 'app-gato-bate-botoes',
  imports: [GatoPerfil],
  template: `
    <div class="grade">
      @for (rotulo of rotulos(); track $index) {
        <button #botao type="button" [class.batido]="batido() === $index" (click)="irPara($index)">{{ rotulo }}</button>
      }
    </div>
    <div
      class="gato"
      [style.transition-duration.s]="duracaoCorrida()"
      [style.transform]="'translate(' + x() + 'px,' + y() + 'px) scaleX(' + (esquerda() ? -1 : 1) + ')'"
    >
      <app-gato-perfil [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [andando]="correndo()" [marcha]="marcha()" [velocidade]="ritmo()" />
    </div>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .grade { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px 40px; padding: 26px 40px; }
    button {
      padding: 8px 4px; border: none; border-radius: 8px; background: #8ecae6; color: #023047; font: 600 13px inherit;
      box-shadow: 0 3px 0 #5fa8c9; cursor: pointer;
    }
    button.batido { animation: tremer .45s; background: #ffb703; }
    .gato { position: absolute; left: 0; top: 0; transition-property: transform; transition-timing-function: ease-in-out; pointer-events: none; z-index: 1; }
    @keyframes tremer {
      0%, 100% { transform: translate(0) rotate(0); }
      20% { transform: translate(-4px, -2px) rotate(-6deg); }
      40% { transform: translate(4px, 1px) rotate(5deg); }
      60% { transform: translate(-3px, 0) rotate(-3deg); }
      80% { transform: translate(2px, -1px) rotate(2deg); }
    }
  `,
})
export class GatoBateBotoes {
  /** Textos dos botões (a quantidade de botões vem daqui). */
  readonly rotulos = input(['Miau', 'Ração', 'Soneca', 'Novelo', 'Petisco', 'Caixa']);
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('laranja');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(50);
  /** Velocidade de corrida em pixels por segundo. */
  readonly velocidade = input(260);
  /** Milissegundos de "tontura" depois de cada batida, antes de correr de novo. */
  readonly pausa = input(500);

  /** Marcha natural para a velocidade (anda, trota ou galopa) e ritmo das patas, para não "patinar". */
  protected readonly marcha = computed(() => marchaPara(this.velocidade(), this.tamanho()));
  protected readonly ritmo = computed(() => ritmoDasPatas(this.velocidade(), this.tamanho(), this.marcha()));

  private readonly host = inject(ElementRef).nativeElement as HTMLElement;
  private readonly botoes = viewChildren<ElementRef<HTMLButtonElement>>('botao');
  private timer?: ReturnType<typeof setTimeout>;
  private atual = -1;

  protected readonly x = signal(0);
  protected readonly y = signal(150);
  protected readonly esquerda = signal(false);
  protected readonly correndo = signal(false);
  protected readonly batido = signal(-1);
  protected readonly duracaoCorrida = signal(0);
  protected readonly totalBotoes = computed(() => this.rotulos().length);

  constructor() {
    this.timer = setTimeout(() => this.proximoBotao(), 600);
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  /** Sorteia um botão diferente do atual. */
  private proximoBotao(): void {
    let sorteado = this.atual;
    while (sorteado === this.atual && this.totalBotoes() > 1) {
      sorteado = Math.floor(Math.random() * this.totalBotoes());
    }
    this.irPara(sorteado);
  }

  /** Manda o gato até o botão `indice` e agenda a batida. */
  protected irPara(indice: number): void {
    const botao = this.botoes()[indice]?.nativeElement;
    if (!botao) return;
    clearTimeout(this.timer);
    this.atual = indice;

    // Posição do botão relativa à caixa
    const caixa = this.host.getBoundingClientRect();
    const r = botao.getBoundingClientRect();
    const meioY = r.top - caixa.top + r.height / 2 - this.tamanho() * 0.45;

    // Vem pela esquerda se o gato está à esquerda do botão; senão, pela direita
    const vemDaEsquerda = this.x() + this.tamanho() / 2 < r.left - caixa.left + r.width / 2;
    const destinoX = vemDaEsquerda ? r.left - caixa.left - this.tamanho() + 6 : r.right - caixa.left - 6;

    const distancia = Math.hypot(destinoX - this.x(), meioY - this.y());
    const segundos = Math.max(distancia / this.velocidade(), 0.2);

    this.esquerda.set(!vemDaEsquerda);
    this.duracaoCorrida.set(segundos);
    this.correndo.set(true);
    this.x.set(destinoX);
    this.y.set(meioY);

    // Chegou: BUM! O botão treme, o gato descansa e vai para o próximo
    this.timer = setTimeout(() => {
      this.correndo.set(false);
      this.batido.set(indice);
      this.timer = setTimeout(() => {
        this.batido.set(-1);
        this.proximoBotao();
      }, this.pausa());
    }, segundos * 1000);
  }
}
