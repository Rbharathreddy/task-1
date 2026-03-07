import { Component, OnInit,Output,EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-forms',
  templateUrl: './forms.component.html',
  styleUrls: ['./forms.component.css']
})
export class FormsComponent implements OnInit {

  userForm!: FormGroup;

  // Array to store users (READ)
  users: any[] = [];

  // To track edit mode
  editIndex: number | null = null;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    // Create reactive form
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  // CREATE & UPDATE
  onSubmit() {
    if (this.userForm.invalid) {
      return;
    }

    if (this.editIndex === null) {
      // CREATE
      this.users.push(this.userForm.value);
    } else {
      // UPDATE
      this.users[this.editIndex] = this.userForm.value;
      this.editIndex = null; // reset to add mode
    }

    // Reset form after submit
    this.userForm.reset();
  }

  // EDIT (load data into form)
  onEdit(index: number) {
    this.editIndex = index;
    this.userForm.patchValue(this.users[index]);
  }

  // DELETE
  onDelete(index: number) {
    this.users.splice(index, 1);

    // If deleting the item currently being edited, reset form
    if (this.editIndex === index) {
      this.userForm.reset();
      this.editIndex = null;
    }
  }

  @Output() messageEvent = new EventEmitter<string>();

  notifyParent() {
    this.messageEvent.emit('Data from Child');
  }


}