import { IPost } from "./post";
export interface IPostResponse {
  posts: IPost[];
  total: number;
  skip: number;
  limit: number;
}
