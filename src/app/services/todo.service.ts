import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http'; //Importing the angular HTTPClient

import { Todo } from '../models/todo.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  private api = 'http://127.0.0.1:8000/todos';  //API URL

  constructor(private http: HttpClient) {}      //Dependency Injection

  getTodos(): Observable<Todo[]> {
    return this.http.get<Todo[]>(this.api);    //GET - fetching data from URL
  }

  addTodo(todo: Todo): Observable<any> {
    return this.http.post(this.api, todo);    //Adding Data to URL
  }

  completeTodo(id: number): Observable<any> {
    return this.http.put(`${this.api}/${id}`, {});
  }

  deleteTodo(id: number): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }
}

