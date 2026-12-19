import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { TableLazyLoadEvent, TableModule, TableRowSelectEvent } from 'primeng/table';
import { SkeletonModule } from 'primeng/skeleton';
import { ContextMenuModule } from 'primeng/contextmenu';
import { PostEditDialogComponent } from '../post-edit-dialog/post-edit-dialog.component';
import { PostService } from '../../service/post.service';
import { MenuItem } from 'primeng/api';
import { Router } from '@angular/router';
import { IPost } from '../../interfaces/post';

@Component({
  selector: 'app-posts',
  imports: [CommonModule, TableModule, SkeletonModule, ContextMenuModule, PostEditDialogComponent],
  templateUrl: './posts.component.html',
  styleUrl: './posts.component.scss',
})
export class PostsComponent {
  readonly postService = inject(PostService);
  private readonly router = inject(Router);

  pageSize = 10;
  currentPage = 0;
  editVisible = false;
  selectedPost: IPost | null = null;
  menuItems: MenuItem[] = [];

  onLazyLoad(event: TableLazyLoadEvent): void {
    const rows = event.rows ?? 10;
    const first = event.first ?? 0;
    this.pageSize = rows;
    this.currentPage = first / rows;
    this.postService.loadPage(this.currentPage, rows);
  }

  onRowDblClick(event: TableRowSelectEvent): void {
    const post = event.data as IPost;
    if (post) {
      this.router.navigate(['/posts', post.id]);
    }
  }

  onContextMenu(event: MouseEvent, post: IPost): void {
    this.selectedPost = post;
    this.menuItems = [
      {
        label: 'View',
        icon: 'pi pi-eye',
        command: () => this.router.navigate(['/posts', post.id]),
      },
      {
        label: 'Edit',
        icon: 'pi pi-pencil',
        command: () => {
          this.editVisible = true;
        },
      },
      { label: 'Delete', icon: 'pi pi-trash', command: () => this.onDelete(post.id) },
    ];
    event.preventDefault();
  }

  onMenuShow(): void {}

  onDelete(id: number): void {
    this.postService.delete(id, () => {
      this.postService.loadPage(this.currentPage, this.pageSize);
    });
  }

  onEditSaved(): void {
    this.editVisible = false;
    this.postService.loadPage(this.currentPage, this.pageSize);
  }
}
