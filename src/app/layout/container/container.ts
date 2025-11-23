import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from '../sidebar/sidebar';
import { Footer } from '../footer/footer';

@Component({
  standalone: true,
  selector: 'app-container',
  templateUrl: './container.html',
  styleUrls: ['./container.css'],
  imports: [RouterOutlet, Sidebar, Footer],
})
export class ContainerComponent {}
