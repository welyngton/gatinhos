import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { GatoPerfil, PosePerfil, ritmoDasPatas } from '../compartilhado/gato-perfil';
import { NomePelagem } from '../compartilhado/cores';
import { criarLoop } from '../compartilhado/animacao';

/** Etapas da caçada, em ordem. */
type Etapa = 'espreitar' | 'rebolar' | 'bote' | 'voltar';

/**
 * 🐭 Gatinho caçando um ratinho de brinquedo:
 * 1. fica agachado, barriga no chão, espreitando;
 * 2. rebola o bumbum (preparando o pulo!);
 * 3. dá o bote: impulso, voo e pouso com as patas da frente (input `pulo`);
 * 4. vira e volta andando para o lugar, e recomeça.
 */
@Component({
  selector: 'app-gato-cacando',
  imports: [GatoPerfil],
  template: `
    <div class="gato" [class.rebolando]="etapa() === 'rebolar'"
         [style.transform]="'translateX(' + x() + 'px) scaleX(' + (etapa() === 'voltar' ? -1 : 1) + ')'">
      <app-gato-perfil [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [pose]="pose()"
                       [pulo]="pulo()" [alturaPulo]="35" [andando]="etapa() === 'voltar'" [velocidade]="ritmo" />
    </div>
    <span class="ratinho" [class.pego]="etapa() === 'bote' && pulo() > 0.75">🐭</span>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; }
    .gato { position: absolute; left: 0; bottom: 6px; }
    .gato.rebolando app-gato-perfil { display: inline-block; animation: rebolar .14s ease-in-out infinite alternate; transform-origin: 30% 100%; }
    .ratinho { position: absolute; right: 30px; bottom: 8px; font-size: 22px; transition: transform .25s; }
    .ratinho.pego { transform: translateY(-26px) rotate(30deg); }
    @keyframes rebolar { from { transform: rotate(-1.2deg); } to { transform: rotate(1.2deg); } }
  `,
})
export class GatoCacando {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('preto');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(110);

  private readonly host = inject(ElementRef).nativeElement as HTMLElement;
  protected readonly etapa = signal<Etapa>('espreitar');
  protected readonly pose = signal<PosePerfil>('agachado');
  protected readonly pulo = signal(-1);
  protected readonly x = signal(20);
  protected ritmo = 1;

  constructor() {
    let tempoNaEtapa = 0;
    const inicioX = 20;
    criarLoop((dt) => {
      tempoNaEtapa += dt;
      const T = this.tamanho();
      // O bote termina com o nariz em cima do ratinho
      const distanciaBote = Math.max(this.host.clientWidth - 30 - inicioX - T * 1.05, 40);
      const trocar = (proxima: Etapa) => { this.etapa.set(proxima); tempoNaEtapa = 0; };

      switch (this.etapa()) {
        case 'espreitar':
          this.pose.set('agachado');
          if (tempoNaEtapa > 1.4) trocar('rebolar');
          break;
        case 'rebolar':
          if (tempoNaEtapa > 1.1) { trocar('bote'); this.pulo.set(0.22); }
          break;
        case 'bote': {
          // pulo de 0,22 (já agachado) até 1, em 0,9 s; avança só durante o voo
          const antes = this.pulo();
          const depois = Math.min(1, antes + dt / 0.9);
          const voo = (p: number) => Math.min(Math.max((p - 0.42) / 0.36, 0), 1);
          this.x.set(this.x() + (voo(depois) - voo(antes)) * distanciaBote);
          this.pulo.set(depois);
          if (depois >= 1 && tempoNaEtapa > 1.4) { this.pulo.set(-1); this.pose.set('em-pe'); trocar('voltar'); }
          break;
        }
        case 'voltar': {
          // vira (scaleX -1) e anda de volta até o ponto de partida
          const v = 70;
          this.ritmo = ritmoDasPatas(v, T);
          this.x.set(Math.max(inicioX, this.x() - v * dt));
          if (this.x() <= inicioX) { this.pose.set('agachado'); trocar('espreitar'); }
          break;
        }
      }
    });
  }
}
