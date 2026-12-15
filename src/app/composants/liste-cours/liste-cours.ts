import { Component, Output, EventEmitter, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FiltreCoursPipe } from '../../pipes/filtre-cours-pipe';
import { TriCoursPipe } from '../../pipes/tri-cours-pipe';
import { UpperCasePipe } from '@angular/common';
import { type Cours } from '../../donnees/cours';
import { RouterLink } from '@angular/router';
import { Catalogue } from '../../services/catalogue';

@Component({
  selector: 'app-liste-cours',
  imports: [RouterLink, FormsModule, FiltreCoursPipe, TriCoursPipe, UpperCasePipe],
  templateUrl: './liste-cours.html',
  styleUrl: './liste-cours.css',
})
export class ListeCours {
  private catalogue = inject(Catalogue);

  recherche = '';
  tri: 'asc' | 'desc' = 'asc';
  @Output() coursSelectionne = new EventEmitter<Cours>();
  coursActif: Cours | null = null;
  cours: Cours[] = this.catalogue.lister();

  selectionner(c: Cours) {
    this.coursActif = c;
    this.coursSelectionne.emit(c);
  }
}