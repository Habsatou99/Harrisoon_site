import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlightSearch]',
})
export class HighlightSearchDirective implements OnChanges {
  @Input('appHighlightSearch') searchText: string = ''; // Texte de recherche
  @Input() content: string = ''; // Contenu à surligner

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(): void {
    // Si searchText est vide, réinitialiser
    if (!this.searchText) {
      this.removeHighlight();
      return;
    }

    // Si la valeur de searchText est trouvée dans le contenu, surligner
    if (this.content && this.content.toLowerCase().includes(this.searchText.toLowerCase())) {
      this.highlightText();
    } else {
      this.removeHighlight();
    }
  }

  private highlightText() {
    // Remplacer les occurrences du texte recherché par des span avec la classe "highlight"
    const searchRegEx = new RegExp(`(${this.searchText})`, 'gi'); // Sensible à la casse

    const highlightedContent = this.content.replace(searchRegEx, `<span class="highlight">$1</span>`);
    
    // Appliquer le HTML modifié (avec surlignage) à l'élément
    this.renderer.setProperty(this.el.nativeElement, 'innerHTML', highlightedContent);
  }

  private removeHighlight() {
    // Réinitialiser le contenu sans surlignage
    this.renderer.setProperty(this.el.nativeElement, 'innerHTML', this.content);
  }
}
