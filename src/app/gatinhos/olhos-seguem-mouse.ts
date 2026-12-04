import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { GatoFrente } from '../compartilhado/gato-frente';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 👀 Gatinho cujos olhos acompanham o mouse em QUALQUER lugar da página.
 *
 * Escuta `document:mousemove`, calcula o ângulo entre o centro do gato
 * e o ponteiro e repassa isso para os inputs `olharX`/`olharY` do
 * `app-gato-frente`.
 */
@Component({
  selector: 'app-olhos-seguem-mouse',
  imports: [GatoFrente],
  host: { '(document:mousemove)': 'aoMoverMouse($event)' },
  template: `<app-gato-frente [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [olharX]="olharX()" [olharY]="olharY()" />`,
  styles: `:host { display: inline-block; }`,
})
export class OlhosSeguemMouse {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('laranja');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(90);

  private readonly host = inject(ElementRef).nativeElement as HTMLElement;
  protected readonly olharX = signal(0);
  protected readonly olharY = signal(0);

  protected aoMoverMouse(evento: MouseEvent): void {
    const caixa = this.host.getBoundingClientRect();
    const centroX = caixa.left + caixa.width / 2;
    const centroY = caixa.top + caixa.height * 0.4; // altura aproximada dos olhos
    const angulo = Math.atan2(evento.clientY - centroY, evento.clientX - centroX);
    // Perto do gato o olhar é mais "fraco"; longe, vai até a borda do olho
    const forca = Math.min(Math.hypot(evento.clientX - centroX, evento.clientY - centroY) / 120, 1);
    this.olharX.set(Math.cos(angulo) * forca);
    this.olharY.set(Math.sin(angulo) * forca);
  }
}
