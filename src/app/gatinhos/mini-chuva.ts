import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { MiniGato } from '../compartilhado/mini-gato';
import { NOMES_PELAGENS, NomePelagem } from '../compartilhado/cores';
import { AcaoMini } from '../compartilhado/pixel-gato';
import { criarLoop } from '../compartilhado/animacao';

/** Um gatinho da chuva. */
interface Pingo { id: number; x: number; y: number; vy: number; pelagem: NomePelagem; acao: AcaoMini; t: number; esquerda: boolean }

/**
 * 🌧️ Chuva de mini gatinhos: eles caem (gravidade), pousam de pé (quadros
 * do pouso), e saem trotando para um dos lados.
 */
@Component({
  selector: 'app-mini-chuva',
  imports: [MiniGato],
  template: `
    @for (p of pingos(); track p.id) {
      <app-mini-gato class="g" [style.transform]="'translate(' + p.x + 'px,' + p.y + 'px)'"
        [acao]="p.acao" [quadro]="p.acao === 'pular' ? (p.vy > 0 ? 5 : 6) : -1" [pelagem]="p.pelagem" [tamanho]="tamanho()" [espelhar]="p.esquerda" />
    }
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .g { position: absolute; left: 0; top: 0; }
  `,
})
export class MiniChuva {
  /** Largura de cada gatinho em pixels. */
  readonly tamanho = input(40);
  /** Gatinhos por segundo. */
  readonly intensidade = input(1.6);

  protected readonly pingos = signal<Pingo[]>([]);
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  constructor() {
    let id = 0, acumulado = 0;
    criarLoop((dt) => {
      const W = this.host.clientWidth || 400, H = this.host.clientHeight || 230, T = this.tamanho();
      const chao = H - T * 0.69 - 6;
      acumulado += dt * this.intensidade();
      const lista = this.pingos().map((p) => ({ ...p }));
      while (acumulado > 1) {
        acumulado--;
        lista.push({ id: id++, x: Math.random() * (W - T), y: -T, vy: 0, pelagem: NOMES_PELAGENS[id % 5], acao: 'pular', t: 0, esquerda: Math.random() < 0.5 });
      }
      for (const p of lista) {
        if (p.acao === 'pular') {
          p.vy += 700 * dt; p.y += p.vy * dt;
          if (p.y >= chao) { p.y = chao; p.vy = 0; p.t += dt; if (p.t > 0.25) p.acao = 'trotar'; }
        } else p.x += (p.esquerda ? -1 : 1) * 0.87 * T * dt;
      }
      this.pingos.set(lista.filter((p) => p.x > -T && p.x < W).slice(-40));
    });
  }
}
