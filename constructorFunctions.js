/**
 * Define the Course and Assignment concepts using constructor functions
 */

// --------------------------
// Constructor Function for Assignment
// --------------------------
function Assignment(title, dueDate) {
  // Set the title of the assignment
  this.title = title;
  // Set the due date of the assignment
  this.dueDate = dueDate;
}

// --------------------------
// Shared method for Assignment using prototype
// --------------------------
Assignment.prototype.printAssignment = function() {
  // Display the title and due date of the assignment
  console.log('   Title: ' + this.title + ' | Due Date: ' + this.dueDate);
};

// --------------------------
// Constructor Function for Course
// --------------------------
function Course(courseName, instructor, creditHours, assignments) {
  // Set the name of the course
  this.courseName = courseName;
  // Set the instructor for the course
  this.instructor = instructor;
  // Set the number of credit hours
  this.creditHours = creditHours;
  // Store an array of assignments for this course
  this.assignments = assignments;
}

// --------------------------
// Shared method for Course using prototype
// --------------------------
Course.prototype.courseInfo = function() { 
  // Display course details
  console.log('Course: ' + this.courseName + 
              ' | Instructor: ' + this.instructor + 
              ' | Credit Hours: ' + this.creditHours);
  
  // Display header for assignments
  console.log('Assignments >>>');
  
  // Loop through all assignments and call their printAssignment method
  for (let a of this.assignments) {
    a.printAssignment();
  }
};

// --------------------------
// Create Assignment objects using the Assignment constructor
// --------------------------
let a1 = new Assignment('Project Proposal', 'Jan 15');
let a2 = new Assignment('Midterm Report', 'Feb 20');
let a3 = new Assignment('Final Report', 'Mar 30');
let a4 = new Assignment('Presentation', 'Apr 10');

// --------------------------
// Create Course objects using the Course constructor
// --------------------------
let c1 = new Course('Software Engineering', 'Dr. Pepper', 3, [a1, a2]);
let c2 = new Course('Data Science', 'Dr. Evil', 6, [a3, a4]);

// --------------------------
// Display information for each course
// --------------------------
c1.courseInfo();
c2.courseInfo();
