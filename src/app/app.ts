import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { EnTete } from './composants/en-tete/en-tete';
import { PiedPage } from './composants/pied-page/pied-page';
import { Session } from './services/session'; 
import { Inscriptions } from './services/inscriptions';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, EnTete, PiedPage],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('catalogue-cours');

  session = inject(Session);
  private router = inject(Router);
  inscriptions = inject(Inscriptions);

  deconnecter() {
    this.session.deconnecter();
    this.router.navigateByUrl('/');
  }
}