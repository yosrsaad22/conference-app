import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CONFERENCES, OLD_CONFERENCE } from '../conference-data';
@Component({
  selector: 'app-conferences',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './conferences.html',
  styleUrl: './conferences.css'
})
export class Conferences {
  conferences = CONFERENCES;
  old = OLD_CONFERENCE;
}
