import { Component, computed, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NomePelagem } from '../compartilhado/cores';
import { AcaoMini } from '../compartilhado/pixel-gato';
import { criarLoop } from '../compartilhado/animacao';

/**
 * 🪜 Gatinho subindo uma escada, um degrau por pulo. No topo ele senta,
 * e depois a cena recomeça. Cada pulo é um arco (parábola) do degrau atual ao próximo.
 */
@Component({
  selector: 'app-mini-escada',
  imports: [MiniGato],
  template: `
    @for (d of degraus(); track $index) {
      <div class="degrau" [style.left.px]="$index * largura()" [style.height.px]="($index + 1) * altura()" [style.width.px]="largura()"></div>
    }
    <div class="gato" [style.transform]="'translate(' + x() + 'px,' + -y() + 'px)'">
      <app-mini-gato [acao]="acao()" [quadro]="quadro()" [pelagem]="pelagem()" [tamanho]="tamanho()" />
    </div>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .degrau { position: absolute; bottom: 0; background: #b9a3dd; border-top: 3px solid #7e5fb8; box-sizing: border-box; }
    .gato { position: absolute; left: 0; bottom: 0; }
  `,
})
export class MiniEscada {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('preto');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(48);
  /** Número de degraus. */
  readonly quantidade = input(6);

  protected readonly degraus = computed(() => Array.from({ length: this.quantidade() }));
  protected readonly largura = computed(() => this.tamanho() * 1.15);
  protected readonly altura = computed(() => this.tamanho() * 0.42);
  protected readonly x = signal(0);
  protected readonly y = signal(0);
  protected readonly acao = signal<AcaoMini>('sentar');
  protected readonly quadro = signal(-1);

  constructor() {
    let degrau = 0, t = 0;
    criarLoop((dt) => {
      t += dt;
      const L = this.largura(), A = this.altura(), base = (d: number) => (d + 1) * A - 4;
      if (degrau >= this.quantidade() - 1) {
        this.acao.set('abanar-rabo'); this.quadro.set(-1);
        if (t > 2.5) { degrau = 0; t = 0; this.x.set(0); this.y.set(base(0)); }
        return;
      }
      // 0,25 s parado (agacha) + 0,55 s de pulo
      const p = Math.min(Math.max((t - 0.25) / 0.55, 0), 1);
      this.acao.set('pular'); this.quadro.set(Math.min(7, Math.floor(p * 8)));
      const voo = Math.min(Math.max((p - 0.25) / 0.5, 0), 1);
      this.x.set(degrau * L + voo * L);
      this.y.set(base(degrau) + voo * A + 22 * 4 * voo * (1 - voo));
      if (t > 0.85) { degrau++; t = 0; }
    });
  }
}
