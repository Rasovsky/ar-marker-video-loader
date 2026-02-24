import {
  Component,
  OnInit,
  signal,
  effect,
} from '@angular/core';

@Component({
  selector: 'app-marker-detection',
  templateUrl: 'marker-detection.page.html',
  styleUrls: ['marker-detection.page.scss'],
  standalone: false,
})
export class MarkerDetectionPage implements OnInit {
  readonly markerDetected = signal(false);
  private readonly sceneReady = signal(false);
  private markerEl: HTMLElement | null = null;

  constructor() {
    effect((onCleanup) => {
      if (!this.sceneReady()) return;

      this.markerEl = document.querySelector('a-marker#marker-hiro');
      if (!this.markerEl) return;

      const onFound = (): void => this.markerDetected.set(true);
      const onLost = (): void => this.markerDetected.set(false);

      this.markerEl.addEventListener('markerFound', onFound);
      this.markerEl.addEventListener('markerLost', onLost);

      onCleanup(() => {
        this.markerEl?.removeEventListener('markerFound', onFound);
        this.markerEl?.removeEventListener('markerLost', onLost);
        this.markerEl = null;
      });
    });
  }

  ngOnInit(): void {
    const checkScene = (): void => {
      const scene = document.querySelector('a-scene') as unknown as {
        hasLoaded?: boolean;
      };
      if (scene?.hasLoaded) {
        this.sceneReady.set(true);
        return;
      }
      setTimeout(checkScene, 100);
    };
    setTimeout(checkScene, 500);
  }
}
