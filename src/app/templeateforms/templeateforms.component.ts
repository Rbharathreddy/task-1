import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-templeateforms',
  templateUrl: './templeateforms.component.html',
  styleUrls: ['./templeateforms.component.css']
})
export class TempleateformsComponent implements OnInit {

  users: any[] = [];
  userForm!: FormGroup;
  editId: number | null = null;

  constructor(private fb: FormBuilder, private http: HttpClient) {}

  ngOnInit(): void {

    // Create Form
    this.userForm = this.fb.group({
      name: [''],
      email: [''],
      phone: ['']
    });

    // Load Users When Page Loads
    this.getUsers();
  }

  // ✅ GET USERS
  getUsers() {
    this.http.get<any[]>('http://localhost:3000/users')
      .subscribe({
        next: (res) => {
          console.log("Users Data:", res);
          this.users = res;
        },
        error: (err) => {
          console.log("Error:", err);
        }
      });
  }

  // ✅ SAVE OR UPDATE
  submit() {

    if (this.editId) {

      this.http.patch(`http://localhost:3000/users/${this.editId}`, this.userForm.value)
        .subscribe(() => {
          alert('Updated Successfully');
          this.userForm.reset();
          this.editId = null;
          this.getUsers();  // Refresh list
        });

    } else {

      this.http.post('http://localhost:3000/users', this.userForm.value)
        .subscribe(() => {
          alert('Saved Successfully');
          this.userForm.reset();
          this.getUsers();  // Refresh list
        });
    }
  }

  // ✅ EDIT
  editUser(user: any) {
    this.editId = user.id;
    this.userForm.patchValue(user);
  }

  // ✅ DELETE
  deleteUser(id: number) {
    this.http.delete(`http://localhost:3000/users/${id}`)
      .subscribe(() => {
        alert('Deleted Successfully');
        this.getUsers();
      });
  }

}