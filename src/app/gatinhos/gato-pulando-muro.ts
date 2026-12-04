import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { GatoPerfil, PosePerfil, ritmoDasPatas } from '../compartilhado/gato-perfil';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🧱 Gatinho andando e pulando um muro no meio do caminho.
 *
 * A cada quadro o gato avança `velocidade × dt` pixels. Perto do muro,
 * a altura segue uma parábola (o arco do pulo) e a pose muda para
 * `saltando`; longe dele, ele só anda.
 */
@Component({
  selector: 'app-gato-pulando-muro',
  imports: [GatoPerfil],
  template: `
    <div class="muro"></div>
    <div class="gato" [style.transform]="'translate(' + x() + 'px,' + -y() + 'px)'">
      <app-gato-perfil [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [pose]="pose()"
                       [andando]="pose() === 'em-pe'" [velocidade]="ritmo" />
    </div>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .muro {
      position: absolute; left: 50%; bottom: 0; width: 26px; height: 56px; margin-left: -13px;
      background: repeating-linear-gradient(#6d4c9f 0 12px, #4c2f7a 12px 14px); border-radius: 3px 3px 0 0;
    }
    .gato { position: absolute; left: 0; bottom: 6px; }
  `,
})
export class GatoPulandoMuro {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('branco');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(80);
  /** Velocidade em pixels por segundo. */
  readonly velocidade = input(70);
  /** Altura máxima do pulo em pixels. */
  readonly alturaPulo = input(80);

  private readonly host = inject(ElementRef).nativeElement as HTMLElement;
  protected readonly x = signal(-100);
  protected readonly y = signal(0);
  protected readonly pose = signal<PosePerfil>('em-pe');
  protected ritmo = 1;

  constructor() {
    criarLoop((dt) => {
      this.ritmo = ritmoDasPatas(this.velocidade(), this.tamanho());
      const largura = this.host.clientWidth;
      const T = this.tamanho();
      // Pulo começa um corpo antes do muro e termina um corpo depois
      const inicioPulo = largura / 2 - T * 1.1;
      const fimPulo = largura / 2 + T * 0.1;

      let novoX = this.x() + this.velocidade() * dt * (this.pose() === 'saltando' ? 2.2 : 1);
      if (novoX > largura + 20) novoX = -T - 20; // saiu da tela: recomeça

      if (novoX > inicioPulo && novoX < fimPulo) {
        const t = (novoX - inicioPulo) / (fimPulo - inicioPulo); // 0 → 1 durante o pulo
        this.y.set(4 * this.alturaPulo() * t * (1 - t)); // parábola
        this.pose.set('saltando');
      } else {
        this.y.set(0);
        this.pose.set('em-pe');
      }
      this.x.set(novoX);
    });
  }
}
