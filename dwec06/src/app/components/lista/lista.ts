import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { PostService } from '../../services/post';
import { Post } from '../../models/post.model';

@Component({
  selector: 'app-lista',
  standalone: false,
  templateUrl: './lista.html',
  styleUrl: './lista.css',
})
export class Lista implements OnInit {
  posts: Post[] = [];
  filtro = '';
  error = '';

  constructor(
    private postService: PostService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.postService.getAll().subscribe({
      next: (data) => {
        this.posts = data;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'No se han podido cargar los posts. Inténtalo más tarde.';
        this.cdr.detectChanges();
      },
    });
  }

  postsFiltrados(): Post[] {
    const texto = this.filtro.toLowerCase();
    return this.posts.filter((p) => p.title.toLowerCase().includes(texto));
  }
}