import { Component, computed, input } from '@angular/core';

/**
 * 🐾 Trilha de pegadas: um gato invisível atravessa a caixa e as
 * pegadas aparecem uma de cada vez, alternando esquerda e direita
 * (como na neve!), e depois somem.
 */
@Component({
  selector: 'app-pegadas-andando',
  template: `
    @for (p of pegadas(); track $index) {
      <svg class="pegada" viewBox="0 0 40 40" [style.left.%]="p.x" [style.top.%]="p.y"
           [style.animation-duration.s]="duracao()" [style.animation-delay.s]="p.atraso" aria-hidden="true">
        <ellipse cx="20" cy="26" rx="9" ry="8" [attr.fill]="cor()" />
        <ellipse cx="9" cy="15" rx="3.5" ry="4.5" [attr.fill]="cor()" />
        <ellipse cx="16" cy="9" rx="3.5" ry="4.5" [attr.fill]="cor()" />
        <ellipse cx="24" cy="9" rx="3.5" ry="4.5" [attr.fill]="cor()" />
        <ellipse cx="31" cy="15" rx="3.5" ry="4.5" [attr.fill]="cor()" />
      </svg>
    }
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .pegada { position: absolute; width: 22px; height: 22px; rotate: 90deg; opacity: 0; animation: pisar linear infinite; }
    @keyframes pisar {
      0% { opacity: 0; transform: scale(.6); }
      3% { opacity: 1; transform: scale(1); }
      45% { opacity: 1; }
      60%, 100% { opacity: 0; }
    }
  `,
})
export class PegadasAndando {
  /** Cor das pegadas. */
  readonly cor = input('#7c3aed');
  /** Quantas pegadas na trilha. */
  readonly quantidade = input(14);
  /** Segundos para a trilha inteira aparecer e sumir. */
  readonly duracao = input(5);

  /** Pegadas em zigue-zague: pares pares em cima, ímpares embaixo. */
  protected readonly pegadas = computed(() =>
    Array.from({ length: this.quantidade() }, (_, i) => ({
      x: 3 + (i / this.quantidade()) * 90,
      y: i % 2 ? 54 : 38,
      atraso: (i / this.quantidade()) * this.duracao() * 0.5,
    })),
  );
}
