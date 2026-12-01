import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  templateUrl: './not-found.html',
  styleUrl: './not-found.css',
  host: {
    // Listen to mouse movement anywhere on the window, not just on this page.
    '(window:mousemove)': 'followCursor($event)'
  }
})
export class NotFound {
  private router = inject(Router);

  // The URL the visitor tried to open, e.g. "/resume".
  badUrl = this.router.url;

  // Quick links back to real pages (shown with @for).
  pages = [
    { label: 'Home', path: '/' },
    { label: 'Data Binding', path: '/data-binding' },
    { label: 'Directives', path: '/directives' }
  ];

  // 1. The "0" eye: the pupil moves toward the cursor.
  eye = viewChild<ElementRef<HTMLElement>>('eye');
  pupilX = signal(0);
  pupilY = signal(0);

  followCursor(event: MouseEvent) {
    const eyeEl = this.eye()?.nativeElement;
    if (!eyeEl) {
      return;
    }
    const box = eyeEl.getBoundingClientRect();
    const dx = event.clientX - (box.left + box.width / 2);
    const dy = event.clientY - (box.top + box.height / 2);
    const angle = Math.atan2(dy, dx);
    const distance = Math.min(box.width * 0.22, Math.hypot(dx, dy) / 8);
    this.pupilX.set(Math.cos(angle) * distance);
    this.pupilY.set(Math.sin(angle) * distance);
  }
}
