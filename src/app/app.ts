import { Component } from '@angular/core';
import { CaixaComponent } from './caixa/caixa';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CaixaComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {}
