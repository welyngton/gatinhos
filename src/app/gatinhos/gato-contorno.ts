import { Component, computed, ElementRef, inject, input, signal } from '@angular/core';
import { GatoPerfil, marchaPara, ritmoDasPatas } from '../compartilhado/gato-perfil';
import { criarLoop } from '../compartilhado/animacao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🔄 Gatinho correndo em volta das BORDAS — da caixa ou da página inteira.
 *
 * O perímetro é tratado como uma "pista" de comprimento
 * 2 × (largura + altura). A variável `percorrido` diz quantos pixels
 * o gato já andou; a partir dela descobrimos em qual lado ele está,
 * a posição (x, y) e o giro (0°, 90°, 180°, 270°).
 */
@Component({
  selector: 'app-gato-contorno',
  imports: [GatoPerfil],
  template: `
    <div class="gato" [class.fixo]="pagina()" [style.transform]="transformacao()">
      <app-gato-perfil [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [andando]="true" [marcha]="marcha()" [velocidade]="ritmo()" />
    </div>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; }
    .gato { position: absolute; left: 0; top: 0; pointer-events: none; transform-origin: 0 0; }
    .gato.fixo { position: fixed; z-index: 1000; }
  `,
})
export class GatoContorno {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('laranja');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(50);
  /** Velocidade em pixels por segundo. */
  readonly velocidade = input(180);
  /** `false` = corre na borda da caixa; `true` = corre na borda da janela do navegador. */
  readonly pagina = input(false);

  /** Marcha natural para a velocidade (anda, trota ou galopa) e ritmo das patas, para não "patinar". */
  protected readonly marcha = computed(() => marchaPara(this.velocidade(), this.tamanho()));
  protected readonly ritmo = computed(() => ritmoDasPatas(this.velocidade(), this.tamanho(), this.marcha()));

  private readonly host = inject(ElementRef).nativeElement as HTMLElement;
  private percorrido = 0;
  protected readonly transformacao = signal('');

  constructor() {
    criarLoop((dt) => {
      // Tamanho da "pista": a caixa ou a janela
      const largura = this.pagina() ? document.documentElement.clientWidth : this.host.clientWidth;
      const altura = this.pagina() ? innerHeight : this.host.clientHeight;
      const T = this.tamanho(); // comprimento do gato
      const H = T * 0.68; // altura do gato
      // Comprimento útil de cada lado (descontando o próprio gato)
      const Lh = largura - T;
      const Lv = altura - T;
      const perimetro = 2 * (Lh + Lv);
      if (Lh <= 0 || Lv <= 0) return; // área pequena demais (ou invisível)

      this.percorrido = (this.percorrido + this.velocidade() * dt) % perimetro;
      let e = this.percorrido;

      // O giro é aplicado a partir do canto superior esquerdo do gato
      let x: number, y: number, giro: number;
      if (e < Lh) {
        [x, y, giro] = [e, altura - H, 0]; // chão: indo para a direita
      } else if ((e -= Lh) < Lv) {
        [x, y, giro] = [largura - H, altura - e, -90]; // parede direita: subindo
      } else if ((e -= Lv) < Lh) {
        [x, y, giro] = [largura - e, H, 180]; // teto: de ponta-cabeça, indo para a esquerda
      } else {
        e -= Lh;
        [x, y, giro] = [H, e, 90]; // parede esquerda: descendo
      }
      this.transformacao.set(`translate(${x}px, ${y}px) rotate(${giro}deg)`);
    });
  }
}
