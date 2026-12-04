import { Component, ElementRef, computed, inject, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NomePelagem } from '../compartilhado/cores';
import { AcaoMini } from '../compartilhado/pixel-gato';
import { criarLoop } from '../compartilhado/animacao';

/** Uma etapa da rotina: ação, duração (s) e se o gato se desloca. */
interface Etapa { acao: AcaoMini; segundos: number; anda?: boolean }

/** O dia de um gato, em ordem. */
const ROTINA: Etapa[] = [
  { acao: 'andar', segundos: 3, anda: true },
  { acao: 'sentar', segundos: 1.5 },
  { acao: 'lamber-pata', segundos: 2 },
  { acao: 'lavar-rosto', segundos: 1.6 },
  { acao: 'bocejar', segundos: 1.5 },
  { acao: 'deitar', segundos: 1.2 },
  { acao: 'dormir', segundos: 3.5 },
  { acao: 'espreguicar', segundos: 1.6 },
  { acao: 'trotar', segundos: 2, anda: true },
];

/**
 * 🗓️ A rotina de um gatinho: anda, senta, se lambe, boceja, deita, dorme,
 * se espreguiça e sai trotando. Uma pequena "máquina de estados" que troca
 * a ação do sprite depois de alguns segundos.
 */
@Component({
  selector: 'app-mini-rotina',
  imports: [MiniGato],
  template: `
    <div class="gato" [style.transform]="'translateX(' + x() + 'px)'">
      @if (etapa().acao === 'dormir') { <span class="zzz">z<small>z</small></span> }
      <app-mini-gato [acao]="etapa().acao" [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" />
    </div>
    <span class="rotulo">{{ etapa().acao }}</span>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .gato { position: absolute; left: 0; bottom: 14px; }
    .zzz { position: absolute; right: 0; top: -14px; font: 700 14px monospace; color: #6b4fa0; animation: sobe 1.4s infinite; }
    .rotulo { position: absolute; top: 8px; left: 10px; font: 600 12px monospace; color: #6b5a8a; }
    @keyframes sobe { from { transform: translateY(6px); opacity: 0; } 50% { opacity: 1; } to { transform: translateY(-8px); opacity: 0; } }
  `,
})
export class MiniRotina {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('rajado');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(72);

  private readonly indice = signal(0);
  protected readonly etapa = computed(() => ROTINA[this.indice()]);
  protected readonly x = signal(10);
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  constructor() {
    let t = 0;
    criarLoop((dt) => {
      t += dt;
      const e = this.etapa();
      if (e.anda) {
        const v = (e.acao === 'trotar' ? 0.87 : 0.34) * this.tamanho();
        const max = (this.host.clientWidth || 400) + this.tamanho();
        this.x.update((x) => (x + v * dt > max ? -this.tamanho() : x + v * dt));
      }
      if (t > e.segundos) {
        t = 0;
        this.indice.update((i) => (i + 1) % ROTINA.length);
      }
    });
  }
}
