import { Component, computed, input } from '@angular/core';
import { GatoPerfil, ritmoDasPatas } from '../compartilhado/gato-perfil';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🌀 Gatinho correndo em círculos atrás do próprio rabo.
 *
 * Truque de CSS: o gato é deslocado `raio` pixels para cima do centro e
 * o "braço" invisível (.orbita) gira 360°. Resultado: o gato percorre
 * um círculo, sempre "olhando" na direção do movimento.
 */
@Component({
  selector: 'app-gato-perseguindo-rabo',
  imports: [GatoPerfil],
  template: `
    <div class="orbita" [style.--duracao]="duracao() + 's'">
      <div class="gato" [style.--raio]="raio() + 'px'">
        <app-gato-perfil [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [andando]="true" marcha="trote" [velocidade]="ritmo()" />
      </div>
    </div>
    <span class="poeira"></span>
  `,
  styles: `
    :host { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; position: relative; }
    .orbita { position: relative; width: 0; height: 0; animation: girar var(--duracao) linear infinite; }
    /* Centraliza o gato horizontalmente e o afasta "raio" pixels do centro */
    .gato { position: absolute; transform: translate(-50%, calc(-100% - var(--raio))); }
    .poeira { position: absolute; width: 40px; height: 40px; border-radius: 50%; background: radial-gradient(#e9dccf, transparent 70%); animation: pulsar 0.6s ease-in-out infinite alternate; }
    @keyframes girar { to { transform: rotate(360deg); } }
    @keyframes pulsar { to { transform: scale(1.4); opacity: .4; } }
  `,
})
export class GatoPerseguindoRabo {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('frajola');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(60);
  /** Raio do círculo em pixels. */
  readonly raio = input(30);
  /** Segundos por volta completa. */
  readonly duracao = input(1.4);

  /** Velocidade na borda do círculo (2πr / duração) → ritmo das patas. */
  protected readonly ritmo = computed(() =>
    ritmoDasPatas((2 * Math.PI * (this.raio() + this.tamanho() * 0.3)) / this.duracao(), this.tamanho(), 'trote'),
  );
}
