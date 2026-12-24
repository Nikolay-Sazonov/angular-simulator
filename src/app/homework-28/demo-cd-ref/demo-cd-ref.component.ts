import { HttpClient } from '@angular/common/http';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, DoCheck, inject } from '@angular/core';

@Component({
  selector: 'app-demo-cd-ref',
  imports: [],
  templateUrl: './demo-cd-ref.component.html',
  styleUrl: './demo-cd-ref.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DemoCdRefComponent implements DoCheck {
  count:number = 0;
  apiData: any = null;
  private intervalId: any = null;

  http = inject(HttpClient);
  cdr = inject(ChangeDetectorRef)

  ngDoCheck(): void {
    console.log('Change Detection')
  }

  markForCheckScenario(): void {
    this.count++;
    this.cdr.markForCheck();
  }

  detectChangesScenario(): void {
    this.count++;
    this.cdr.detectChanges();
  }

  detachComponent(): void {
    this.cdr.detach();
    console.log('Component detached')
  }
  changeByClick(): void {
    this.count++;
  }

  changeByTimeout(): void {
    setTimeout(() => {
      this.count++;
    }, 500);
  }

  changeByInterval(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    this.intervalId = setInterval(() => {
      this.count++;
    }, 1000);
  }

  changeByPromise(): void {
    Promise.resolve().then(() => {
      this.count++;
    });
  }
  reattachComponent(): void {
    this.cdr.reattach();
    console.log('Component reattached')
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}
