import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html'
})
export class UsersComponent implements OnInit {
  users: any[] = [];
  filteredUsers: any[] = [];
  searchTerm: string = '';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any>('https://dummyjson.com/users').subscribe(res => {
      this.users = res.users;
      this.filteredUsers = [...this.users]; 
    });
  }

  searchUsers() {
    const term = this.searchTerm.trim().toLowerCase();
    if (term) {
      this.filteredUsers = this.users.filter(user =>
        `${user.firstName} ${user.lastName}`.toLowerCase().includes(term)
      );
    } else {
      this.filteredUsers = [...this.users]; 
    }
  }

  onKeyup() {
    if (!this.searchTerm.trim()) {
      this.filteredUsers = [...this.users];
    }
  }
}
