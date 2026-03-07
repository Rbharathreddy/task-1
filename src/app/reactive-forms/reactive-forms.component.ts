import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CartService } from '../serives/cart.service';   // ✅ fixed path
import { Student } from '../model/student';

@Component({
  selector: 'app-reactive-forms',
  templateUrl: './reactive-forms.component.html',
  styleUrls: ['./reactive-forms.component.css']
})
export class ReactiveFormsComponent implements OnInit {
  studentForm!: FormGroup;
  students: Student[] = [];
  isEditMode = false;
  editId: number | undefined = undefined;   // ✅ correct type

  constructor(
    private fb: FormBuilder,
    private studentService: CartService
  ) {}

  ngOnInit(): void {
    this.studentForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required]
    });

    this.loadStudents();
  }

  // READ
  loadStudents() {
    this.studentService.getStudents().subscribe(data => {
      this.students = data;
    });
  }

  // CREATE & UPDATE
  submit() {
    if (this.studentForm.invalid) return;

    const student: Student = this.studentForm.value;

    if (this.isEditMode && this.editId !== undefined) {
      // UPDATE
      this.studentService.updateStudent(this.editId, student).subscribe(res => {
        const index = this.students.findIndex(s => s.id === this.editId);
        if (index !== -1) {
          this.students[index] = { ...res, id: this.editId };
        }
        this.resetForm();
      });
    } else {
      // CREATE
      this.studentService.addStudent(student).subscribe(res => {
        this.students.unshift(res);
        this.resetForm();
      });
    }
  }

  // EDIT (prefill form)
  edit(student: Student) {
    this.isEditMode = true;
    this.editId = student.id;   // student.id is number | undefined, OK
    this.studentForm.patchValue({
      name: student.name,
      email: student.email,
      phone: student.phone
    });
  }

  // DELETE
  delete(id: number | undefined) {
    if (!id) return;
    if (!confirm('Are you sure you want to delete?')) return;

    this.studentService.deleteStudent(id).subscribe(() => {
      this.students = this.students.filter(s => s.id !== id);
    });
  }

  resetForm() {
    this.studentForm.reset();
    this.isEditMode = false;
    this.editId = undefined;   // ✅ not null
  }
}
