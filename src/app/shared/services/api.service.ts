import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { API } from '../api/api';
import { AddClient, Client } from '../../modules/bpm/bpm000/bpm000-model';

export interface UserEntry {
  user?: string;
  userName?: string;
  username?: string;
  name?: string;
  firstName?: string;
  email?: string;
  password?: string;
}

export type UserResponse = Record<string, UserEntry> | null;

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  constructor(private http: HttpClient) {}

  createUser(user: UserEntry): Observable<UserEntry> {
    return this.http.post<UserEntry>(API.users, user);
  }

  getUsers(): Observable<UserResponse> {
    return this.http.get<UserResponse>(API.users);
  }

  loginUser(login: string, password: string): Observable<UserEntry | null> {
    const normalizedLogin = login.trim().toLowerCase();
    const normalizedPassword = password.trim();

    return this.getUsers().pipe(
      map((users) => {
        if (!users) {
          return null;
        }

        return (
          Object.values(users).find((entry) => {
            const userName = entry.userName?.toString().trim().toLowerCase() ?? null;
            const username = entry.username?.toString().trim().toLowerCase() ?? null;
            const user = entry.user?.toString().trim().toLowerCase() ?? null;
            const name = entry.name?.toString().trim().toLowerCase() ?? null;
            const firstName = entry.firstName?.toString().trim().toLowerCase() ?? null;
            const email = entry.email?.toString().trim().toLowerCase() ?? null;
            const passwordMatches = entry.password?.toString().trim() === normalizedPassword;

            return (
              userName === normalizedLogin ||
              username === normalizedLogin ||
              user === normalizedLogin ||
              name === normalizedLogin ||
              firstName === normalizedLogin ||
              email === normalizedLogin
            ) && passwordMatches;
          }) ?? null
        );
      })
    );
  }

getClients(): Observable<Client[]> {
  return this.http.get<any>(API.clients).pipe(
    map(response => response ? Object.values(response) : [])
  );
}
createClient(client: AddClient): Observable<AddClient> {
  return this.http.post<AddClient>(API.clients, client);
}
createAccount(account: {owner: string; account: string; balance: number}): Observable<{owner: string; account: string; balance: number}> {
  return this.http.post<{owner: string; account: string; balance: number}>(API.accounts, account);
}

  getOperations(): Observable<Record<string, unknown> | null> {
    return this.http.get<Record<string, unknown> | null>(API.operations);
  }

  getAccounts(): Observable<Record<string, unknown> | null> {
    return this.http.get<Record<string, unknown> | null>(API.accounts);
  }

  deleteAccount(id: string): Observable<void> {
  return this.http.delete<void>(
    API.accounts.replace('.json', `/${id}.json`)
  );
}
    postOperation(data: any): Observable<any> {
    return this.http.post(`${API.operations}`, data);
  }
}
