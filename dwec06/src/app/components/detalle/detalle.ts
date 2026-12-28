import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PostService } from '../../services/post';
import { Post } from '../../models/post.model';


@Component({
  selector: 'app-detalle',
  standalone: false,
  templateUrl: './detalle.html',
  styleUrl: './detalle.css',
})
export class Detalle implements OnInit {
  post: Post | null =  null;
  editando = false;
  mensaje = '';
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private postService: PostService,
    private cdr: ChangeDetectorRef
  ) {}

    ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.postService.getById(id).subscribe({
      next: (data) => {
        this.post = data;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'No se ha podido cargar el post.';
        this.cdr.detectChanges();
      },
    });
  }

  activarEdicion(): void {
    this.editando = true;
  }

  guardar(): void {
    if (!this.post) return;
    this.postService.update(this.post.id, this.post).subscribe((data) => {
      this.post = data;
      this.editando = false;
      this.mensaje = 'Post actualizado';
      this.cdr.detectChanges();
    });
  }

  eliminar(): void {
    if (!this.post) return;
    this.postService.delete(this.post.id).subscribe(() => {
      this.mensaje = 'Post eliminado';
      this.cdr.detectChanges();
      setTimeout(() => {
        this.router.navigate(['/posts']);
      }, 1500);
    });
  }
}