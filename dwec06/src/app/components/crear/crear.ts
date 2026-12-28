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

  crear(): void {
    this.postService.create(this.nuevoPost).subscribe((data) => {
      this.mensaje = `Post creado con id ${data.id}`;
      this.nuevoPost = { userId: 1, id: 0, title: '', body: '' };
      this.cdr.detectChanges();
    });
  }
}
