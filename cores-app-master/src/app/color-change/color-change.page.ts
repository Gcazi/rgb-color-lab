import { Component } from '@angular/core';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, 
  IonBackButton, IonButtons, IonItem, IonLabel, 
  IonRange, IonButton 
} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-color-change',
  templateUrl: './color-change.page.html',
  styleUrls: ['./color-change.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonBackButton, IonButtons, IonItem, IonLabel,
    IonRange, IonButton, FormsModule
  ]
})
export class ColorChangePage {
  vermelho: number = 0;
  verde: number = 0;
  azul: number = 0;

  corDoBotao: string = '#3880ff';
  corFundoTela: string = '#ffffff';

  constructor() {}

  mudarCorBotao() {
    this.corDoBotao = `rgb(${this.vermelho}, ${this.verde}, ${this.azul})`;
  }

  mudarCorFundo() {
    this.corFundoTela = `rgb(${this.vermelho}, ${this.verde}, ${this.azul})`;
  }
}