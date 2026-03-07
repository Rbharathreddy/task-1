import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

interface CommentEntry {
  user: string;
  role: string;
  date: string;
  text: string;
}

@Component({
  selector: 'app-table-design',
  templateUrl: './table-design.component.html',
  styleUrls: ['./table-design.component.css']
})
export class TableDesignComponent {

  // isCategoryOpen = false;
  // isSubCategoryOpen = false;

  // categories = ['TIS Submission', 'Developer', 'Consultant LE'];
  // subCategories = ['Access Layout (CAD)', 'Traffic Study', 'Road Design'];

  // selectedCategory = 'TIS Submission';
  // selectedSubCategory = 'Access Layout (CAD)';

  // toggleCategory() {
  //   this.isCategoryOpen = !this.isCategoryOpen;
  //   this.isSubCategoryOpen = false;
  // }

  // toggleSubCategory() {
  //   this.isSubCategoryOpen = !this.isSubCategoryOpen;
  //   this.isCategoryOpen = false;
  // }

  // selectCategory(item: string) {
  //   this.selectedCategory = item;
  //   this.isCategoryOpen = false;
  // }

  // selectSubCategory(item: string) {
  //   this.selectedSubCategory = item;
  //   this.isSubCategoryOpen = false;
  // }

  
  /* -----------------------------
     Category Dropdown
  ----------------------------- */

  // comment text
  commentText: string = '';



  // category dropdown
  categories: string[] = [
    'TIS Submission',
    'Traffic Study',
    'Road Design'
  ];

  selectedCategory: string = 'TIS Submission';
  isCategoryOpen: boolean = false;

  // subcategory dropdown
  subCategories: string[] = [
    'Access Layout (CAD)',
    'Signal Layout',
    'Traffic Impact Study'
  ];

  selectedSubCategory: string = 'Access Layout (CAD)';
  isSubCategoryOpen: boolean = false;

  // file
  selectedFileName: string = 'No File Chosen';
  selectedFile: any;

  /* ---------------- CATEGORY ---------------- */

  toggleCategory() {
    this.isCategoryOpen = !this.isCategoryOpen;
  }

  selectCategory(item: string) {
    this.selectedCategory = item;
    this.isCategoryOpen = false;
  }

  /* ---------------- SUB CATEGORY ---------------- */

  toggleSubCategory() {
    this.isSubCategoryOpen = !this.isSubCategoryOpen;
  }

  selectSubCategory(item: string) {
    this.selectedSubCategory = item;
    this.isSubCategoryOpen = false;
  }

  /* ---------------- FILE ---------------- */

  onFileSelected(event: any) {

    const file = event.target.files[0];

    if (file) {
      this.selectedFile = file;
      this.selectedFileName = file.name;
    }

  }

  /* ---------------- SUBMIT ---------------- */

  submit() {

    const payload = {

      tesReferenceNumber: "TES12345",
      commentId: 1,
      comments: this.commentText,
      actionType: "Reply",
      layoutsChanged: true,

      category: this.selectedCategory,
      subCategory: this.selectedSubCategory,

      fileName: this.selectedFileName

    };
debugger
    console.log("Form Data:");
    console.log(payload);

  }

  /* ---------------- CANCEL ---------------- */

  cancel() {

    this.commentText = '';
    this.selectedCategory = 'TIS Submission';
    this.selectedSubCategory = 'Access Layout (CAD)';
    this.selectedFileName = 'No File Chosen';

    console.log("Form Reset");

  }


}
