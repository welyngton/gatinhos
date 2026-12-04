import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { GatoPerfil, ritmoDasPatas } from '../compartilhado/gato-perfil';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🧱 Gatinho andando e pulando um muro no meio do caminho.
 *
 * O pulo inteiro (agachar, impulso, voo, pouso e amortecer) é desenhado
 * pelo `app-gato-perfil` a partir do input `pulo` (0 → 1). Aqui só
 * controlamos o tempo e o deslocamento para a frente, que acontece
 * SÓ durante o voo (0,42 a 0,78): agachado e pousando, o gato fica parado.
 */
@Component({
  selector: 'app-gato-pulando-muro',
  imports: [GatoPerfil],
  template: `
    <div class="muro"></div>
    <div class="gato" [style.transform]="'translateX(' + x() + 'px)'">
      <app-gato-perfil [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [andando]="pulo() < 0"
                       [velocidade]="ritmo" [pulo]="pulo()" [alturaPulo]="alturaPulo()" />
    </div>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .muro {
      position: absolute; left: 50%; bottom: 0; width: 22px; height: 46px; margin-left: -11px;
      background: repeating-linear-gradient(#6d4c9f 0 10px, #4c2f7a 10px 12px); border-radius: 3px 3px 0 0;
    }
    .gato { position: absolute; left: 0; bottom: 4px; }
  `,
})
export class GatoPulandoMuro {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('branco');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(90);
  /** Velocidade da caminhada em pixels por segundo. */
  readonly velocidade = input(45);
  /** Altura do pulo em pixels. */
  readonly alturaPulo = input(55);
  /** Duração do pulo completo em segundos. */
  readonly duracaoPulo = input(1.4);

  private readonly host = inject(ElementRef).nativeElement as HTMLElement;
  protected readonly x = signal(-120);
  /** Progresso do pulo (0–1) ou -1 quando está só andando. */
  protected readonly pulo = signal(-1);
  protected ritmo = 1;

  constructor() {
    let pulou = false;
    criarLoop((dt) => {
      const T = this.tamanho();
      const largura = this.host.clientWidth;
      this.ritmo = ritmoDasPatas(this.velocidade(), T);
      // As patas da frente ficam ~0,75 do tamanho à direita do início do desenho
      const decolagem = largura / 2 - T * 1.3;
      const distanciaVoo = T * 1.55;

      if (this.pulo() < 0) {
        this.x.set(this.x() + this.velocidade() * dt);
        if (!pulou && this.x() >= decolagem) { pulou = true; this.pulo.set(0); }
        if (this.x() > largura + 20) { this.x.set(-T - 20); pulou = false; }
        return;
      }

      // Pulando: avança o progresso; anda para a frente só no voo
      const antes = this.pulo();
      const depois = Math.min(1, antes + dt / this.duracaoPulo());
      const noVoo = (p: number) => Math.min(Math.max((p - 0.42) / 0.36, 0), 1);
      this.x.set(this.x() + (noVoo(depois) - noVoo(antes)) * distanciaVoo);
      this.pulo.set(depois >= 1 ? -1 : depois);
    });
  }
}
