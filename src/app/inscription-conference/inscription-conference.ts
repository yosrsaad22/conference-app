import { Component, input, inject, computed } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CONFERENCES, OLD_CONFERENCE } from '../conference-data';
@Component({ selector: 'app-inscription-conference', imports: [RouterLink], templateUrl: './inscription-conference.html', styleUrl: './inscription-conference.css' })
export class InscriptionConference {
  id = input.required<string>();
  title = input.required<string>();
  conference = computed(() => [...CONFERENCES, OLD_CONFERENCE].find(c => c.id === Number(this.id())));
  private router = inject(Router);
  confirmerInscription() {
    if (this.conference()) this.router.navigate(['/confirmation']);
  }
}
