import { Component, ChangeDetectorRef } from '@angular/core';
import { PostService } from '../../services/post';
import { Post } from '../../models/post.model';
@Component({
  selector: 'app-crear',
  standalone: false,
  templateUrl: './crear.html',
  styleUrl: './crear.css',
})
export class Crear {
  nuevoPost: Post = { userId: 1, id: 0, title: '', body: '' };
  mensaje = '';

  constructor(
    private postService: PostService,
    private cdr: ChangeDetectorRef
  ) {}

  actualizarTitulo(evento: Event): void {
    const input = evento.target as HTMLInputElement;
    this.nuevoPost.title = input.value;
    this.cdr.detectChanges();
  }

  actualizarBody(evento: Event): void {
    const textarea = evento.target as HTMLTextAreaElement;
    this.nuevoPost.body = textarea.value;
    this.cdr.detectChanges();
  }

  crear(): void {
    if (!this.nuevoPost.title || !this.nuevoPost.body) return;

    this.postService.create(this.nuevoPost).subscribe((data) => {
      this.mensaje = `Post creado con id ${data.id}`;
      this.nuevoPost = { userId: 1, id: 0, title: '', body: '' };
      this.cdr.detectChanges()
    })
  }
}
