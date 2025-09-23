import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';

import React from 'react';
import type { Student } from '../store/reducer/type';
import { useDispatch } from 'react-redux';
import { removeStudent } from '../store/reducer/studentReducer';
import { useSelector } from 'react-redux';
import type { StateType } from '../store/reducer';

interface StudentListProps {
  students: Student[];
  onEdit: (student: Student) => void;
}

const StudentList: React.FC<StudentListProps> = ({ onEdit }) => {
  const dispatch = useDispatch();
  const students = useSelector((state: StateType) => state.students.student);

  const handleDelete = (id: string) => {
    
    if (window.confirm("Bạn có chắc chắn muốn xóa không")){
      dispatch(removeStudent(id));
    }
  }
  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>#</TableCell>
            <TableCell>Mã sinh viên</TableCell>
            <TableCell>Tên sinh viên</TableCell>
            <TableCell>Tuổi</TableCell>
            <TableCell>Giới tính</TableCell>
            <TableCell>Hành động</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {students.map((s, i) => (
            <TableRow key={s.id}>
              <TableCell>{i + 1}</TableCell>
              <TableCell>{s.id}</TableCell>
              <TableCell>{s.name}</TableCell>
              <TableCell>{s.age}</TableCell>
              <TableCell>{s.gender}</TableCell>
              <TableCell>
                <div className="flex gap-10">
                  <Button variant="contained" color="error">
                    Xem
                  </Button>
                  <Button variant="contained" color="warning" onClick={() => onEdit(s)}>
                    Sửa
                  </Button>
                  <Button
                    variant="contained"
                    color="success"
                    onClick={() => handleDelete(s.id)}
                  >
                    Xóa
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default StudentList;