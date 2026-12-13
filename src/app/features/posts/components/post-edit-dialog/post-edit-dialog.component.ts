import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, OnChanges, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { IPost } from '../../interfaces/post';
import { PostService } from '../../service/post.service';

@Component({
  selector: 'app-post-edit-dialog',
  imports: [
    CommonModule,
    FormsModule,
    DialogModule,
    ButtonModule,
    InputTextModule,
    InputNumberModule,
  ],
  templateUrl: './post-edit-dialog.component.html',
  styleUrl: './post-edit-dialog.component.scss',
})
export class PostEditDialogComponent implements OnChanges {
  @Input() visible = false;
  @Input() post: IPost | null = null;
  @Output() closed = new EventEmitter<void>();
  @Output() saved = new EventEmitter<void>();

  private readonly postService = inject(PostService);

  form = { title: '', tags: '', views: 0 };

  ngOnChanges(): void {
    if (this.post) {
      this.form = {
        title: this.post.title,
        tags: this.post.tags.join(', '),
        views: this.post.views,
      };
    }
  }

  save(): void {
    if (!this.post) return;
    const payload: Partial<IPost> = {
      title: this.form.title,
      tags: this.form.tags
        .split(', ')
        .map((t) => t.trim())
        .filter(Boolean),
      views: this.form.views,
    };
    this.postService.update(this.post.id, payload, () => this.saved.emit());
  }
}
