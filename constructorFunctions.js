/**
 * Define the Course and Assignment concepts using constructor functions
 */


// Constructor Function for Assignment
function Assignment(title, dueDate) {
  this.title = title;
  this.dueDate = dueDate;
}

// Shared method using prototype
Assignment.prototype.printAssignment = function() {
  console.log('   Title: ' + this.title + ' | Due Date: ' + this.dueDate);
};

// Constructor Function for Course
function Course(courseName, instructor, creditHours, assignments) {
  this.courseName = courseName;
  this.instructor = instructor;
  this.creditHours = creditHours;
  this.assignments = assignments;
}

// Shared method using prototype
Course.prototype.courseInfo = function() { //for every object created by NewCourse(...) will automatically inherit this method instead of having it's own copy 
  console.log('Course: ' + this.courseName + 
              ' | Instructor: ' + this.instructor + 
              ' | Credit Hours: ' + this.creditHours);
  console.log('Assignments >>>');
  for (let a of this.assignments) {
    a.printAssignment();
  }
};

// Create Assignment objects, creates objects with the same properties as the constructor function
let a1 = new Assignment('Project Proposal', 'Jan 15');
let a2 = new Assignment('Midterm Report', 'Feb 20');
let a3 = new Assignment('Final Report', 'Mar 30');
let a4 = new Assignment('Presentation', 'Apr 10');

// Create Course objects
let c1 = new Course('Software Engineering', 'Dr. Pepper', 3, [a1, a2]);
let c2 = new Course('Data Science', 'Dr. Evil', 6, [a3, a4]);

// Display course info
c1.courseInfo();
c2.courseInfo();
