import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { CONFERENCES, OLD_CONFERENCE } from '../conference-data';
@Component({ selector: 'app-conference-details', imports: [RouterLink], templateUrl: './conference-details.html', styleUrl: './conference-details.css' })
export class ConferenceDetails {
  private route = inject(ActivatedRoute);
  private params = toSignal(this.route.paramMap, { initialValue: this.route.snapshot.paramMap });
  id = computed(() => this.params().get('id'));
  conference = computed(() => [...CONFERENCES, OLD_CONFERENCE].find(c => c.id === Number(this.id())));
}
