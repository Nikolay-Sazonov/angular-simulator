import { HttpClient } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

@Component({
  selector: 'app-demo-cd',
  imports: [],
  templateUrl: './demo-cd.component.html',
  styleUrl: './demo-cd.component.scss',
  changeDetection: ChangeDetectionStrategy.Default,
})

export class DemoCdComponent {
  http = inject(HttpClient);

  count: number = 0;
  apiData: any = null;
  private intervalId: any = null;


  ngDoCheck() {
    console.log('Change Detection');
  }

  scenarioOne():void {
    this.count++;
  }

  scenarioTwo():void {
    setTimeout(() => {
      this.count++;
    },1000);
  }

  scenarioThree():void {
    Promise.resolve().then(() =>{
      this.count++;
    });
  }

  scenarioFour(): void {
    this.http.get('https://jsonplaceholder.typicode.com/users/1').subscribe(data => {
      this.apiData = data;
      this.count++
    })
  }

  scenarioFive(): void {
    if (this.intervalId){
      clearInterval(this.intervalId);
    }
    this.intervalId = setInterval(() => {
      this.count++;
    },1000);
  }

  scenarioSix(): void {
    this.count++;

    setTimeout(() => {
      this.count++; 
    }, 500);

    Promise.resolve().then(() => {
      this.count++; 
    });
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}
