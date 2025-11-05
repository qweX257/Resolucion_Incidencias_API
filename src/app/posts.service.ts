import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

export interface Post {
  id: number,
  title: string,
  body: string
}

@Injectable({
  providedIn: 'root'
})
export class PostsService {
  private baseURL: string = "https://jsonplaceholder.typicode.com/posts"
  
  // declarar la propiedad sin inicializar
  post = null as any;

  constructor(private http:HttpClient) {
    // ahora sí podemos llamar a this.getPosts()
    this.post=toSignal(this.getPosts());
   }

  // Método reactivo (Observable)
  getPosts(){
    return this.http.get<Post[]>(this.baseURL).pipe(map(posts => posts.slice(0,10)))
  }

} // cierra clase
