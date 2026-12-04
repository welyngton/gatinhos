import { Component, computed, ElementRef, inject, input, signal } from '@angular/core';
import { GatoPerfil, marchaPara, ritmoDasPatas } from '../compartilhado/gato-perfil';
import { aleatorio, criarLoop } from '../compartilhado/animacao';
import { NomePelagem } from '../compartilhado/cores';

/**
 * 🔴 Gatinho perseguindo um pontinho de laser.
 *
 * O laser pula para um lugar aleatório de tempos em tempos
 * (ou para onde você clicar). O gato corre atrás com velocidade
 * constante, em pixels por segundo.
 */
@Component({
  selector: 'app-gato-laser',
  imports: [GatoPerfil],
  host: { '(click)': 'aoClicar($event)' },
  template: `
    <span class="laser" [style.transform]="'translate(' + laserX() + 'px,' + laserY() + 'px)'"></span>
    <div class="gato" [style.transform]="'translate(' + x() + 'px,' + y() + 'px) scaleX(' + (esquerda() ? -1 : 1) + ')'">
      <app-gato-perfil [pelagem]="pelagem()" [cor]="cor()" [tamanho]="tamanho()" [andando]="correndo()" [marcha]="marcha()" [velocidade]="ritmo()" />
    </div>
    <p class="dica">Clique para mover o laser</p>
  `,
  styles: `
    :host { display: block; position: relative; width: 100%; height: 100%; overflow: hidden; cursor: pointer; }
    .laser {
      position: absolute; left: -6px; top: -6px; width: 12px; height: 12px; border-radius: 50%;
      background: #ff1744; box-shadow: 0 0 10px 4px #ff174488; transition: transform .25s ease-out;
    }
    .gato { position: absolute; left: 0; top: 0; pointer-events: none; }
    .dica { position: absolute; bottom: 4px; width: 100%; text-align: center; margin: 0; font-size: 12px; color: #6b5a8a; }
  `,
})
export class GatoLaser {
  /** Pelagem: `preto`, `branco`, `frajola`, `rajado` ou `laranja`. */
  readonly pelagem = input<NomePelagem>('branco');
  /** Cor personalizada do pelo (vazio = usa a cor da pelagem). */
  readonly cor = input('');
  /** Largura do gatinho em pixels. */
  readonly tamanho = input(56);
  /** Velocidade do gato em pixels por segundo. */
  readonly velocidade = input(220);
  /** Milissegundos entre os pulos automáticos do laser. */
  readonly intervaloLaser = input(1500);

  /** Marcha natural para a velocidade (anda, trota ou galopa) e ritmo das patas, para não "patinar". */
  protected readonly marcha = computed(() => marchaPara(this.velocidade(), this.tamanho()));
  protected readonly ritmo = computed(() => ritmoDasPatas(this.velocidade(), this.tamanho(), this.marcha()));

  private readonly host = inject(ElementRef).nativeElement as HTMLElement;
  private tempoParado = 0;

  protected readonly laserX = signal(150);
  protected readonly laserY = signal(80);
  protected readonly x = signal(10);
  protected readonly y = signal(100);
  protected readonly correndo = signal(false);
  protected readonly esquerda = signal(false);

  constructor() {
    criarLoop((dt) => {
      // 1) De tempos em tempos o laser muda de lugar sozinho
      this.tempoParado += dt * 1000;
      if (this.tempoParado > this.intervaloLaser()) this.sortearLaser();

      // 2) O gato corre em direção ao laser (o "nariz" mira o pontinho)
      const nariz = this.tamanho() * (this.esquerda() ? 0.1 : 0.9);
      const dx = this.laserX() - (this.x() + nariz);
      const dy = this.laserY() - (this.y() + this.tamanho() * 0.5);
      const dist = Math.hypot(dx, dy);
      this.correndo.set(dist > 4);
      if (dist <= 4) return;

      const passo = Math.min(dist, this.velocidade() * dt);
      this.x.set(this.x() + (dx / dist) * passo);
      this.y.set(this.y() + (dy / dist) * passo);
      if (Math.abs(dx) > 8) this.esquerda.set(dx < 0);
    });
  }

  private sortearLaser(): void {
    this.tempoParado = 0;
    this.laserX.set(aleatorio(20, this.host.clientWidth - 20));
    this.laserY.set(aleatorio(20, this.host.clientHeight - 30));
  }

  protected aoClicar(evento: MouseEvent): void {
    const caixa = this.host.getBoundingClientRect();
    this.tempoParado = 0;
    this.laserX.set(evento.clientX - caixa.left);
    this.laserY.set(evento.clientY - caixa.top);
  }
}
