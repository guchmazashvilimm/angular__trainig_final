import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-client-header',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './client-header.html',
  styleUrls: ['./client-header.scss']
})
export class ClientHeader {

  @Output() search = new EventEmitter<any>();

  searchForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.searchForm = this.fb.group({
      firstName: [''],
      lastName: [''],
      clientKey: ['']
    });
  }

  onSearch(): void {
    this.search.emit(this.searchForm.value);
  }
}