import { Component ,OnInit} from '@angular/core';
import { FormGroup,FormBuilder,Validators } from '@angular/forms';
import { UserServicesService } from '../user-services.service';
import { User } from '../model/user'

@Component({
  selector: 'app-table-forms',
  templateUrl: './table-forms.component.html',
  styleUrls: ['./table-forms.component.css']
})
export class TableFormsComponent implements OnInit {

  userForm!: FormGroup;
  users: User[] = [];
  editMode = false;
  selectedUserId!: number;

  constructor(
    private fb: FormBuilder,
    private userService: UserServicesService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadUsers();
  }

  initForm() {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  loadUsers() {
    this.userService.getUsers().subscribe(data => {
      this.users = data;
    });
  }

  onSubmit() {
    if (this.userForm.invalid) return;

    const user: User = this.userForm.value;

    if (this.editMode) {
      user.id = this.selectedUserId;
      this.userService.updateUser(user).subscribe(() => {
        this.loadUsers();
        this.resetForm();
      });
    } else {
      this.userService.addUser(user).subscribe(() => {
        this.loadUsers();
        this.resetForm();
      });
    }
  }

  editUser(user: User) {
    this.editMode = true;
    this.selectedUserId = user.id!;
    this.userForm.patchValue(user);
  }

  deleteUser(id: number) {
    this.userService.deleteUser(id).subscribe(() => {
      this.loadUsers();
    });
  }

  resetForm() {
    this.editMode = false;
    this.userForm.reset();
  }


  trackById(index: number, user: User) {
  return user.id;
}
}