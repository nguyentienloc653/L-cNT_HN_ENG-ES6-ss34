import type { Student } from '../store/reducer/type';
import StudentForm from '../components/StudentForm';
import StudentList from '../components/StudentList';
import Toolbar from '../components/Toolbar';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addStudent, updateStudent } from '../store/reducer/studentReducer';

const StudentManagement = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const dispatch = useDispatch()

  const handleAddStudent = (student: Student) => {
  dispatch(addStudent(student));
};

const handleUpdateStudent = (student: Student) => {
  dispatch(updateStudent(student));
  setEditingStudent(null); // reset lại form
};


  const handleSearch = (keyword: string) => {
    setStudents((prev) =>
      prev.filter((s) =>
        s.name.toLowerCase().includes(keyword.toLowerCase())
      ),
    );
  };

  return (
    <div className="flex gap-6 p-6">
      <div className="flex-1">
        <Toolbar onSearch={handleSearch} />
        <StudentList
          students={students}
          onEdit={setEditingStudent}
        />
      </div>

      <StudentForm
        key={editingStudent?.id || 'new'}
        onSubmit={editingStudent ? handleUpdateStudent : handleAddStudent}
        student={editingStudent}
      />
    </div>
  );
};

export default StudentManagement;

