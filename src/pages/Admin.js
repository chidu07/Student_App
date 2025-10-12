import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Admin.css";

const Admin = () => {
  const [activeTab, setActiveTab] = useState("students");
  const [students, setStudents] = useState([]);
  const [marks, setMarks] = useState([]);

  // Student Form State - Updated to match database columns
  const [studentForm, setStudentForm] = useState({
    sid: "",
    fname: "",
    lname: "",
    email: "",
    pno: "",
    course: "",
    dept: "",
    sem: "",
  });

  // Marks Form State
  const [marksForm, setMarksForm] = useState({
    studentId: "",
    subject: "",
    marksObtained: "",
    maxMarks: "100",
    examType: "Midterm",
  });

  const [editingStudent, setEditingStudent] = useState(null);
  const [editingMarks, setEditingMarks] = useState(null);

  // Fetch students from API - COMMENTED FOR NOW
  const fetchStudents = async () => {
    try {
      // const response = await axios.get("http://localhost:9090/api/students");
      // setStudents(response.data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  // Fetch marks from API - COMMENTED FOR NOW
  const fetchMarks = async () => {
    try {
      // const response = await axios.get("http://localhost:9090/api/marks");
      // setMarks(response.data);
    } catch (error) {
      console.error("Error fetching marks:", error);
    }
  };

  // Load data on component mount
  useEffect(() => {
    // Using sample data for now
    const sampleStudents = [
      {
        id: 1,
        sid: "STU001",
        fname: "John",
        lname: "Doe",
        email: "john.doe@example.com",
        pno: "1234567890",
        course: "Computer Science",
        dept: "Engineering",
        sem: "3rd",
      },
      {
        id: 2,
        sid: "STU002",
        fname: "Jane",
        lname: "Smith",
        email: "jane.smith@example.com",
        pno: "0987654321",
        course: "Physics",
        dept: "Science",
        sem: "2nd",
      },
    ];

    const sampleMarks = [
      {
        id: 1,
        studentId: "STU001",
        studentName: "John Doe",
        subject: "Mathematics",
        marksObtained: 85,
        maxMarks: 100,
        examType: "Midterm",
        percentage: 85,
        grade: "A",
      },
      {
        id: 2,
        studentId: "STU002",
        studentName: "Jane Smith",
        subject: "Quantum Mechanics",
        marksObtained: 92,
        maxMarks: 100,
        examType: "Final",
        percentage: 92,
        grade: "A+",
      },
    ];

    setStudents(sampleStudents);
    setMarks(sampleMarks);
  }, []);

  // Calculate grade
  const calculateGrade = (marks) => {
    if (marks >= 90) return "A+";
    if (marks >= 80) return "A";
    if (marks >= 70) return "B";
    if (marks >= 60) return "C";
    if (marks >= 50) return "D";
    return "F";
  };

  // Student Form Handlers
  const handleStudentChange = (e) => {
    const { name, value } = e.target;
    setStudentForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleStudentSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingStudent) {
        // Update student - COMMENTED FOR NOW
        // await axios.put(
        //   `http://localhost:9090/api/students/${editingStudent.id}`,
        //   studentForm
        // );

        // Using local state for update
        const studentData = {
          id: editingStudent.id,
          ...studentForm,
        };
        setStudents(
          students.map((student) =>
            student.id === editingStudent.id ? studentData : student
          )
        );
      } else {
        // Add new student - ONLY THIS API IS ACTIVE
        try {
          await axios.post("http://localhost:9090/api/students", studentForm);
          alert("Student added successfully!");
        } catch (error) {
          alert("Failed to add student: " + error.response.data);
        }

        // For now, also update local state to show the new student
        const studentData = {
          id: Date.now(),
          ...studentForm,
        };
        setStudents([...students, studentData]);
      }
      alert("Added successfully");

      // fetchStudents(); // COMMENTED FOR NOW
      resetStudentForm();
    } catch (error) {
      console.error("Error saving student:", error);
      // Fallback to local state if API fails
      const studentData = {
        id: editingStudent ? editingStudent.id : Date.now(),
        ...studentForm,
      };

      if (editingStudent) {
        setStudents(
          students.map((student) =>
            student.id === editingStudent.id ? studentData : student
          )
        );
      } else {
        setStudents([...students, studentData]);
      }
      resetStudentForm();
    }
  };

  const resetStudentForm = () => {
    setStudentForm({
      sid: "",
      fname: "",
      lname: "",
      email: "",
      pno: "",
      course: "",
      dept: "",
      sem: "",
    });
    setEditingStudent(null);
  };

  // Marks Form Handlers
  const handleMarksChange = (e) => {
    const { name, value } = e.target;
    setMarksForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleMarksSubmit = async (e) => {
    e.preventDefault();

    const student = students.find((s) => s.sid === marksForm.studentId);
    if (!student) {
      alert("Student ID not found!");
      return;
    }

    const marksObtained = parseInt(marksForm.marksObtained);
    const maxMarks = parseInt(marksForm.maxMarks);
    const percentage = ((marksObtained / maxMarks) * 100).toFixed(1);
    const grade = calculateGrade(marksObtained);

    const marksData = {
      id: editingMarks ? editingMarks.id : Date.now(),
      studentId: marksForm.studentId,
      studentName: `${student.fname} ${student.lname}`,
      subject: marksForm.subject,
      marksObtained: marksObtained,
      maxMarks: maxMarks,
      examType: marksForm.examType,
      percentage: parseFloat(percentage),
      grade: grade,
    };

    try {
      if (editingMarks) {
        // Update marks via API - COMMENTED FOR NOW
        // await axios.put(
        //   `http://localhost:9090/api/marks/${editingMarks.id}`,
        //   marksData
        // );
        // fetchMarks();

        // Using local state for update
        setMarks(
          marks.map((mark) => (mark.id === editingMarks.id ? marksData : mark))
        );
      } else {
        // Add marks via API - COMMENTED FOR NOW
        // await axios.post("http://localhost:9090/api/marks", marksData);
        // fetchMarks();

        // Using local state for add
        setMarks([...marks, marksData]);
      }
      resetMarksForm();
    } catch (error) {
      console.error("Error saving marks:", error);
      // Fallback to local state if API fails
      if (editingMarks) {
        setMarks(
          marks.map((mark) => (mark.id === editingMarks.id ? marksData : mark))
        );
      } else {
        setMarks([...marks, marksData]);
      }
      resetMarksForm();
    }
  };

  const resetMarksForm = () => {
    setMarksForm({
      studentId: "",
      subject: "",
      marksObtained: "",
      maxMarks: "100",
      examType: "Midterm",
    });
    setEditingMarks(null);
  };

  // Edit Handlers
  const handleEditStudent = (student) => {
    setStudentForm({
      sid: student.sid,
      fname: student.fname,
      lname: student.lname,
      email: student.email,
      pno: student.pno,
      course: student.course,
      dept: student.dept,
      sem: student.sem,
    });
    setEditingStudent(student);
    setActiveTab("students");
  };

  const handleEditMarks = (mark) => {
    setMarksForm({
      studentId: mark.studentId,
      subject: mark.subject,
      marksObtained: mark.marksObtained.toString(),
      maxMarks: mark.maxMarks.toString(),
      examType: mark.examType,
    });
    setEditingMarks(mark);
    setActiveTab("marks");
  };

  // Delete Handlers
  const handleDeleteStudent = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      try {
        // await axios.delete(`http://localhost:9090/api/students/${id}`); // COMMENTED FOR NOW
        // fetchStudents();

        // Using local state for delete
        setStudents(students.filter((student) => student.id !== id));
        // Also delete associated marks
        setMarks(
          marks.filter((mark) => {
            const student = students.find((s) => s.id === id);
            return student ? mark.studentId !== student.sid : true;
          })
        );
      } catch (error) {
        console.error("Error deleting student:", error);
        // Fallback to local state if API fails
        setStudents(students.filter((student) => student.id !== id));
        // Also delete associated marks
        setMarks(
          marks.filter((mark) => {
            const student = students.find((s) => s.id === id);
            return student ? mark.studentId !== student.sid : true;
          })
        );
      }
    }
  };

  const handleDeleteMarks = async (id) => {
    if (window.confirm("Are you sure you want to delete these marks?")) {
      try {
        // await axios.delete(`http://localhost:9090/api/marks/${id}`); // COMMENTED FOR NOW
        // fetchMarks();

        // Using local state for delete
        setMarks(marks.filter((mark) => mark.id !== id));
      } catch (error) {
        console.error("Error deleting marks:", error);
        // Fallback to local state if API fails
        setMarks(marks.filter((mark) => mark.id !== id));
      }
    }
  };

  const getGradeColor = (grade) => {
    switch (grade) {
      case "A+":
        return "#27ae60";
      case "A":
        return "#2ecc71";
      case "B":
        return "#f39c12";
      case "C":
        return "#e67e22";
      case "D":
        return "#e74c3c";
      case "F":
        return "#c0392b";
      default:
        return "#7f8c8d";
    }
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Manage Students and Marks</p>
      </div>

      {/* Navigation Tabs */}
      <div className="admin-tabs">
        <button
          className={`tab-btn ${activeTab === "students" ? "active" : ""}`}
          onClick={() => setActiveTab("students")}
        >
          Add Student
        </button>
        <button
          className={`tab-btn ${activeTab === "marks" ? "active" : ""}`}
          onClick={() => setActiveTab("marks")}
        >
          Add Marks
        </button>
        <button
          className={`tab-btn ${activeTab === "view" ? "active" : ""}`}
          onClick={() => setActiveTab("view")}
        >
          View All Students
        </button>
      </div>

      <div className="admin-content">
        {/* Add Student Tab */}
        {activeTab === "students" && (
          <div className="form-section">
            <h3>{editingStudent ? "Edit Student" : "Add New Student"}</h3>
            <form onSubmit={handleStudentSubmit} className="admin-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Student ID *</label>
                  <input
                    type="text"
                    name="sid"
                    value={studentForm.sid}
                    onChange={handleStudentChange}
                    required
                    placeholder="Enter student ID"
                  />
                </div>
                <div className="form-group">
                  <label>First Name *</label>
                  <input
                    type="text"
                    name="fname"
                    value={studentForm.fname}
                    onChange={handleStudentChange}
                    required
                    placeholder="Enter first name"
                  />
                </div>
                <div className="form-group">
                  <label>Last Name *</label>
                  <input
                    type="text"
                    name="lname"
                    value={studentForm.lname}
                    onChange={handleStudentChange}
                    required
                    placeholder="Enter last name"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={studentForm.email}
                    onChange={handleStudentChange}
                    required
                    placeholder="Enter email"
                  />
                </div>
                <div className="form-group">
                  <label>Phone *</label>
                  <input
                    type="tel"
                    name="pno"
                    value={studentForm.pno}
                    onChange={handleStudentChange}
                    required
                    placeholder="Enter phone number"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Course *</label>
                  <select
                    name="course"
                    value={studentForm.course}
                    onChange={handleStudentChange}
                    required
                  >
                    <option value="">Select Course</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Physics">Physics</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="Biology">Biology</option>
                    <option value="Engineering">Engineering</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Department *</label>
                  <input
                    type="text"
                    name="dept"
                    value={studentForm.dept}
                    onChange={handleStudentChange}
                    required
                    placeholder="Enter department"
                  />
                </div>
                <div className="form-group">
                  <label>Semester *</label>
                  <select
                    name="sem"
                    value={studentForm.sem}
                    onChange={handleStudentChange}
                    required
                  >
                    <option value="">Select Semester</option>
                    <option value="1st">1st Semester</option>
                    <option value="2nd">2nd Semester</option>
                    <option value="3rd">3rd Semester</option>
                    <option value="4th">4th Semester</option>
                    <option value="5th">5th Semester</option>
                    <option value="6th">6th Semester</option>
                    <option value="7th">7th Semester</option>
                    <option value="8th">8th Semester</option>
                  </select>
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-success">
                  {editingStudent ? "Update Student" : "Add Student"}
                </button>
                <button
                  type="button"
                  className="btn btn-cancel"
                  onClick={resetStudentForm}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Add Marks Tab */}
        {activeTab === "marks" && (
          <div className="form-section">
            <h3>{editingMarks ? "Edit Marks" : "Add Student Marks"}</h3>
            <form onSubmit={handleMarksSubmit} className="admin-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Student ID *</label>
                  <select
                    name="studentId"
                    value={marksForm.studentId}
                    onChange={handleMarksChange}
                    required
                  >
                    <option value="">Select Student</option>
                    {students.map((student) => (
                      <option key={student.id} value={student.sid}>
                        {student.sid} - {student.fname} {student.lname}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    value={marksForm.subject}
                    onChange={handleMarksChange}
                    required
                    placeholder="Enter subject name"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Marks Obtained *</label>
                  <input
                    type="number"
                    name="marksObtained"
                    value={marksForm.marksObtained}
                    onChange={handleMarksChange}
                    required
                    min="0"
                    max={marksForm.maxMarks}
                    placeholder="Enter marks obtained"
                  />
                </div>
                <div className="form-group">
                  <label>Maximum Marks</label>
                  <input
                    type="number"
                    name="maxMarks"
                    value={marksForm.maxMarks}
                    onChange={handleMarksChange}
                    min="1"
                    placeholder="Maximum marks"
                  />
                </div>
                <div className="form-group">
                  <label>Exam Type</label>
                  <select
                    name="examType"
                    value={marksForm.examType}
                    onChange={handleMarksChange}
                  >
                    <option value="Midterm">Midterm</option>
                    <option value="Final">Final</option>
                    <option value="Quiz">Quiz</option>
                    <option value="Assignment">Assignment</option>
                  </select>
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-success">
                  {editingMarks ? "Update Marks" : "Add Marks"}
                </button>
                <button
                  type="button"
                  className="btn btn-cancel"
                  onClick={resetMarksForm}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* View All Students Tab */}
        {activeTab === "view" && (
          <div className="view-section">
            <div className="section-header">
              <h3>All Students ({students.length})</h3>
              <div className="section-actions">
                <button
                  className="btn btn-primary"
                  onClick={() => setActiveTab("students")}
                >
                  Add New Student
                </button>
              </div>
            </div>

            {students.length === 0 ? (
              <div className="no-data">
                <p>No students found. Add some students to get started.</p>
              </div>
            ) : (
              <div className="table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Student ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Course</th>
                      <th>Department</th>
                      <th>Semester</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student) => (
                      <tr key={student.id}>
                        <td>{student.sid}</td>
                        <td>
                          {student.fname} {student.lname}
                        </td>
                        <td>{student.email}</td>
                        <td>{student.pno}</td>
                        <td>{student.course}</td>
                        <td>{student.dept}</td>
                        <td>{student.sem}</td>
                        <td className="actions">
                          <button
                            className="btn-edit"
                            onClick={() => handleEditStudent(student)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn-delete"
                            onClick={() => handleDeleteStudent(student.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Marks Table */}
            <div className="marks-section">
              <h4>Student Marks Records ({marks.length})</h4>
              {marks.length === 0 ? (
                <div className="no-data">
                  <p>No marks records found. Add some marks to get started.</p>
                </div>
              ) : (
                <div className="table-container">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Student ID</th>
                        <th>Student Name</th>
                        <th>Subject</th>
                        <th>Marks</th>
                        <th>Max Marks</th>
                        <th>Percentage</th>
                        <th>Grade</th>
                        <th>Exam Type</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {marks.map((mark) => (
                        <tr key={mark.id}>
                          <td>{mark.studentId}</td>
                          <td>{mark.studentName}</td>
                          <td>{mark.subject}</td>
                          <td>{mark.marksObtained}</td>
                          <td>{mark.maxMarks}</td>
                          <td>{mark.percentage}%</td>
                          <td>
                            <span
                              className="grade-badge"
                              style={{
                                backgroundColor: getGradeColor(mark.grade),
                              }}
                            >
                              {mark.grade}
                            </span>
                          </td>
                          <td>{mark.examType}</td>
                          <td className="actions">
                            <button
                              className="btn-edit"
                              onClick={() => handleEditMarks(mark)}
                            >
                              Edit
                            </button>
                            <button
                              className="btn-delete"
                              onClick={() => handleDeleteMarks(mark.id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
