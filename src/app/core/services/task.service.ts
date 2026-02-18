import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5164/api/tasks';

  getTasks() {
    return this.http.get(this.apiUrl);
  }

  createTask(task: any) {
    return this.http.post(this.apiUrl, task);
  }

  deleteTask(id: number) {
     return this.http.delete(`${this.apiUrl}/${id}`);
   }

  // deleteTask(id: number) {
  // return this.http.delete(`${this.apiUrl}/${id}`, {
  //   responseType: 'text'
  // });
//}

  updateTask(id: number, updates: any) {
    return this.http.put(`${this.apiUrl}/${id}`, updates);
  }
}
