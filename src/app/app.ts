import { Component } from '@angular/core';
import { Header } from './header/header';
import { Aside } from './aside/aside';
import { Footer } from './footer/footer';
import { Catalogue } from './catalogue/catalogue';
import { ContactForm } from './contact-form/contact-form';

@Component({
  selector: 'app-root',
  imports: [Header, Aside, Footer, Catalogue, ContactForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}