import { Component, input } from '@angular/core';

export interface ArticleData {
  _id?: string,
  picture?: string,
  name?: string,
  typeArticle?: string,
  groupe?: string,
  price?: string,
  likers ?: string[],
  dislikers ?: string[],
}

@Component({
  selector: 'app-article-card',
  imports: [],
  templateUrl: './article-card.html',
  styleUrl: './article-card.css',
})
export class ArticleCard {
  article = input<ArticleData | null>(null)
}
