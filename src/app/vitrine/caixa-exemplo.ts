import { Component, computed, input, signal } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import { Exemplo } from './tipos';
import { BlocoCodigo } from './bloco-codigo';
import { CODIGOS } from '../codigos.gerados';

/**
 * Uma "caixinha" do catálogo: título, explicação, demonstração ao vivo,
 * tabela de parâmetros e o código do componente.
 *
 * A demo é renderizada com `NgComponentOutlet`, que recebe o componente
 * e os valores dos inputs definidos no catálogo.
 */
@Component({
  selector: 'app-caixa-exemplo',
  imports: [NgComponentOutlet, BlocoCodigo],
  templateUrl: './caixa-exemplo.html',
  styleUrl: './caixa-exemplo.css',
})
export class CaixaExemplo {
  readonly exemplo = input.required<Exemplo>();
  readonly numero = input(1);

  /** Para exemplos "alternáveis" (que agem na página inteira). */
  protected readonly ligado = signal(false);
  /** Incrementar este número recria a demo do zero (botão "Reiniciar"). */
  protected readonly versao = signal(0);

  protected readonly codigo = computed(() => CODIGOS[this.exemplo().arquivo]);
  protected readonly demos = computed(() => this.exemplo().demos ?? [{}]);
  protected readonly mostrarDemo = computed(() => !this.exemplo().alternavel || this.ligado());
}
