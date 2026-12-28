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

  constructor(
    private postService: PostService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.postService.getAll().subscribe((data) => {
      this.posts = data;
      this.cdr.detectChanges();
    });
  }
}