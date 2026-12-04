import { Component, input } from '@angular/core';
import { GatoFrente } from '../compartilhado/gato-frente';
import { NomePelagem } from '../compartilhado/cores';

/** Lado do botão de onde o gatinho aparece. */
export type LadoEspiao = 'cima' | 'esquerda' | 'direita';

/**
 * 🫣 Botão com um gatinho espião: ao passar o mouse (ou focar com Tab),
 * um gato aparece espiando por trás do botão.
 *
 * Como funciona: o gato fica dentro de uma "janela" com `overflow: hidden`
 * encostada no botão. Escondido, ele está deslocado para fora da janela;
 * no `:hover` ele desliza para dentro e aparece.
 * Para os lados, a mesma janela é girada 90°.
 */
@Component({
  selector: 'app-gato-espiao-botao',
  imports: [GatoFrente],
  template: `
    <span class="janela" [class]="lado()" [style.--t]="tamanho() + 'px'">
      <span class="gato">
        <app-gato-frente [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [olharY]="0.8" [abanarRabo]="false" />
      </span>
    </span>
    <button type="button" class="botao">{{ texto() }}</button>
  `,
  styles: `
    :host { display: inline-block; position: relative; margin: 8px; }
    .botao {
      position: relative; z-index: 1; padding: 10px 18px; border: none; border-radius: 12px;
      background: #f4a261; color: #fff; font: 600 15px inherit; cursor: pointer; box-shadow: 0 3px 0 #d0824a;
    }

    /* A janela mostra só a cabeça: largura = tamanho, altura = 62% do tamanho */
    .janela { position: absolute; width: var(--t); height: calc(var(--t) * .62); overflow: hidden; pointer-events: none; }
    .janela.cima { left: 50%; bottom: 100%; transform: translateX(-50%); }
    .janela.esquerda { left: 0; top: 50%; transform: translate(-50%, -50%) translateX(calc(var(--t) * -.31)) rotate(-90deg); }
    .janela.direita { left: 100%; top: 50%; transform: translate(-50%, -50%) translateX(calc(var(--t) * .31)) rotate(90deg); }

    /* Escondido: o gato fica abaixo da janela. No hover, sobe até a cabeça aparecer
       (-16% compensa o espaço vazio que o SVG reserva acima das orelhas). */
    .gato { display: block; transform: translateY(100%); transition: transform .35s cubic-bezier(.34, 1.56, .64, 1); }
    :host(:hover) .gato, :host(:focus-within) .gato { transform: translateY(-16%); }
  `,
})
export class GatoEspiaoBotao {
  /** Texto do botão. */
  readonly texto = input('Passe o mouse');
  /** De qual lado do botão o gato aparece. */
  readonly lado = input<LadoEspiao>('cima');
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('preto');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(56);
}
