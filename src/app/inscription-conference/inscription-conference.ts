import { Component, input, inject, computed } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { CONFERENCES, OLD_CONFERENCE } from '../conference-data';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-inscription-conference',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './inscription-conference.html',
  styleUrl: './inscription-conference.css'
})

export class InscriptionConference {

  id = input.required<string>();
  title = input.required<string>();

  conference = computed(() =>
    [...CONFERENCES, OLD_CONFERENCE]
      .find(c => c.id === Number(this.id()))
  );

  private router = inject(Router);

  inscriptionForm = new FormGroup({

    Name: new FormControl('', Validators.required),

    Email: new FormControl('', [
      Validators.required,
      Validators.email
    ])

  });

  showForm() {

    if (this.inscriptionForm.valid && this.conference()) {

      console.log(this.inscriptionForm.value);

      this.confirmerInscription();

    }

  }

  confirmerInscription() {

    if (this.conference() && this.inscriptionForm.valid) {

      this.router.navigate(['/confirmation']);

    }

  }

}
