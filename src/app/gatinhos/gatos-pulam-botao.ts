import { Component, input, signal } from '@angular/core';
import { GatoFrente } from '../compartilhado/gato-frente';
import { NomePelagem, pelagemAleatoria } from '../compartilhado/cores';
import { aleatorio } from '../compartilhado/animacao';

/** Um gatinho que saltou do botão. */
interface Salto {
  id: number;
  pelagem: NomePelagem;
  dx: number; // deslocamento horizontal final (px)
  altura: number; // altura do pulo (px, negativo = para cima)
  giro: number; // rotação final (graus)
}

/**
 * 🎉 Botão que solta gatinhos pulando a cada clique, como confete.
 *
 * Cada clique cria `quantidade` saltos com direção, altura e cor
 * sorteadas. O caminho em arco é feito por `@keyframes` usando
 * variáveis CSS (`--dx`, `--altura`, `--giro`) definidas por gato.
 */
@Component({
  selector: 'app-gatos-pulam-botao',
  imports: [GatoFrente],
  template: `
    <div class="palco">
      @for (s of saltos(); track s.id) {
        <span class="saltador" [style.--dx.px]="s.dx" [style.--altura.px]="s.altura" [style.--giro.deg]="s.giro">
          <app-gato-frente [pelagem]="s.pelagem" [tamanho]="tamanho()" />
        </span>
      }
      <button type="button" (click)="soltarGatinhos()">{{ texto() }}</button>
    </div>
  `,
  styles: `
    :host { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; }
    .palco { position: relative; }
    button {
      position: relative; z-index: 1; padding: 12px 22px; border: none; border-radius: 999px;
      background: #2a9d8f; color: #fff; font: 600 16px inherit; cursor: pointer; box-shadow: 0 4px 0 #1f776c;
    }
    button:active { transform: translateY(3px); box-shadow: 0 1px 0 #1f776c; }
    .saltador { position: absolute; left: 50%; top: 0; margin-left: -20px; pointer-events: none; animation: pular 1.1s ease-out forwards; }
    @keyframes pular {
      0% { transform: translate(0, 10px) scale(.2); opacity: 0; }
      15% { opacity: 1; }
      50% { transform: translate(calc(var(--dx) * .6), var(--altura)) scale(1) rotate(calc(var(--giro) / 2)); }
      100% { transform: translate(var(--dx), 60px) scale(.8) rotate(var(--giro)); opacity: 0; }
    }
  `,
})
export class GatosPulamBotao {
  /** Texto do botão. */
  readonly texto = input('Clique e solte os gatinhos!');
  /** Quantos gatinhos pulam a cada clique. */
  readonly quantidade = input(6);
  /** Largura de cada gatinho em pixels. */
  readonly tamanho = input(40);

  protected readonly saltos = signal<Salto[]>([]);
  private proximoId = 0;

  protected soltarGatinhos(): void {
    const novos: Salto[] = Array.from({ length: this.quantidade() }, () => ({
      id: this.proximoId++,
      pelagem: pelagemAleatoria(),
      dx: aleatorio(-160, 160),
      altura: aleatorio(-110, -50),
      giro: aleatorio(-180, 180),
    }));
    this.saltos.update((lista) => [...lista, ...novos]);

    // Remove esses gatinhos quando a animação terminar
    const ids = new Set(novos.map((s) => s.id));
    setTimeout(() => this.saltos.update((lista) => lista.filter((s) => !ids.has(s.id))), 1200);
  }
}
