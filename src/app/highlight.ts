import { Directive, HostBinding, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective {

  @Input() isActive: boolean = false;

  // Lie la classe CSS 'active' à la propriété isActive
  @HostBinding('class.active') get active() {
    return this.isActive;
  }

  // Lie la classe CSS 'hovered' à isHovered
  @HostBinding('class.hovered') isHovered: boolean = false;

  // Lie le style box-shadow
  @HostBinding('style.box-shadow') get shadow(): string {
    return this.isHovered ? '0 2px 8px rgba(0,0,0,0.2)' : 'none';
  }

  // Lie la transition
  @HostBinding('style.transition') transition: string = 'all 0.3s ease';

  @HostListener('mouseenter') onEnter() {
    this.isHovered = true;
  }

  @HostListener('mouseleave') onLeave() {
    this.isHovered = false;
  }
}