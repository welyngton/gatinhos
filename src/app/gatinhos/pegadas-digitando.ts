import { Component, input, signal } from '@angular/core';

/** Uma pegada desenhada na tela. */
interface Pegada {
  id: number;
  x: number; // posição em %
  y: number; // posição em %
  giro: number; // rotação em graus
}

/**
 * 🐾 Pegadas de gatinho que aparecem a cada tecla digitada.
 *
 * Cada tecla cria uma pegada numa posição sorteada. Depois de
 * `duracao` segundos ela é removida da lista (o CSS cuida do fade).
 */
@Component({
  selector: 'app-pegadas-digitando',
  template: `
    @for (p of pegadas(); track p.id) {
      <svg class="pegada" viewBox="0 0 40 40" [style.left.%]="p.x" [style.top.%]="p.y"
           [style.rotate.deg]="p.giro" [style.animation-duration.s]="duracao()" aria-hidden="true">
        <ellipse cx="20" cy="27" rx="10" ry="8" [attr.fill]="cor()" />
        <ellipse cx="8" cy="15" rx="4" ry="5" [attr.fill]="cor()" />
        <ellipse cx="16" cy="9" rx="4" ry="5" [attr.fill]="cor()" />
        <ellipse cx="25" cy="9" rx="4" ry="5" [attr.fill]="cor()" />
        <ellipse cx="33" cy="15" rx="4" ry="5" [attr.fill]="cor()" />
      </svg>
    }
    <input class="campo" placeholder="Digite qualquer coisa..." (keydown)="novaPegada()" />
  `,
  styles: `
    :host { display: flex; align-items: center; justify-content: center; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .campo { position: relative; z-index: 1; padding: 10px 14px; border-radius: 999px; border: 2px solid #e0c9b5; font: inherit; width: 70%; outline: none; }
    .campo:focus { border-color: #f4a261; }
    .pegada { position: absolute; width: 28px; height: 28px; animation: sumir linear forwards; }
    @keyframes sumir {
      0% { opacity: 0; transform: scale(.3); }
      10% { opacity: 1; transform: scale(1); }
      100% { opacity: 0; }
    }
  `,
})
export class PegadasDigitando {
  /** Cor das pegadas. */
  readonly cor = input('#e76f51');
  /** Segundos que cada pegada fica visível. */
  readonly duracao = input(2);
  /** Número máximo de pegadas ao mesmo tempo. */
  readonly maximo = input(40);

  protected readonly pegadas = signal<Pegada[]>([]);
  private proximoId = 0;

  protected novaPegada(): void {
    const pegada: Pegada = {
      id: this.proximoId++,
      x: Math.random() * 92,
      y: Math.random() * 85,
      giro: Math.random() * 60 - 30,
    };
    this.pegadas.update((lista) => [...lista, pegada].slice(-this.maximo()));
    setTimeout(() => this.pegadas.update((lista) => lista.filter((p) => p.id !== pegada.id)), this.duracao() * 1000);
  }
}
