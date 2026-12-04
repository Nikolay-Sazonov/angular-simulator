import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { IPost } from '../../interfaces/post';

@Component({
  selector: 'app-post-detail',
  imports: [CommonModule, RouterLink, CardModule, TagModule, ButtonModule],
  templateUrl: './post-detail.component.html',
  styleUrl: './post-detail.component.scss',
})

export class PostDetailComponent {
  private readonly route = inject(ActivatedRoute);
  readonly post: IPost = this.route.snapshot.data['post'];
}
