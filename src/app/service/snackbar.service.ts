import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {
  opensnackbar(msg: string) {
    throw new Error('Method not implemented.');
  }

  constructor() { }
}
