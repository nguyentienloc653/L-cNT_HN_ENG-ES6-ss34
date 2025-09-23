import {
  Button,
  MenuItem,
  Select,
  TextField,
  type SelectChangeEvent,
} from '@mui/material';

import React, { useEffect } from 'react';
import type { Student } from '../store/reducer/type';
import { useSelector, useDispatch } from 'react-redux';
import type { StateType } from '../store/reducer';
import { ADD_STUDENT, UPDATE_STUDENT } from '../store/reducer/studentReducer';

interface StudentFormProps {
  onSubmit: (student: Student) => void;
  student?: Student | null;
}

type InputChangeEvent = React.ChangeEvent<
  HTMLInputElement | HTMLTextAreaElement
>;
type FormChangeEvent = InputChangeEvent | SelectChangeEvent;

const StudentForm: React.FC<StudentFormProps> = ({ student }) => {
  const students = useSelector((state: StateType) => state.students.student);
  const dispatch = useDispatch();

  const [form, setForm] = React.useState<Student>(
    student || {
      id: '',
      name: '',
      age: 0,
      gender: 'Nam',
      birthday: '',
      hometown: '',
      address: '',
    },
  );
  const [errors, setErrors] = React.useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (student) {
      setForm(student); // fill form khi bấm "Sửa"
    }
  }, [student]);

  const handleChange = (e: FormChangeEvent) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    // validate ID
    if (!form.id) newErrors.id = 'Mã sinh viên không được để trống';
    else if (
      students.find(
        (s) =>
          s.id.toLowerCase().trim() === form.id.toLowerCase().trim() &&
          s.id !== student?.id, // bỏ qua id chính nó khi sửa
      )
    ) {
      newErrors.id = 'Mã sinh viên không được trùng';
    }

    // validate Name
    if (!form.name) newErrors.name = 'Tên sinh viên không được để trống';
    else if (
      students.find(
        (s) =>
          s.name.toLowerCase().trim() === form.name.toLowerCase().trim() &&
          s.id !== student?.id, // bỏ qua chính nó
      )
    ) {
      newErrors.name = 'Tên sinh viên không được trùng';
    }

    // validate Age
    if (!form.age || form.age < 0) newErrors.age = 'Tuổi phải >= 0';

    // validate Birthday
    if (!form.birthday) newErrors.birthday = 'Ngày sinh không được để trống';
    else if (new Date(form.birthday) > new Date())
      newErrors.birthday = 'Ngày sinh không hợp lệ';

    // validate Hometown
    if (!form.hometown) newErrors.hometown = 'Nơi sinh không được để trống';

    // validate Address
    if (!form.address) newErrors.address = 'Địa chỉ không được để trống';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (student) {
      // đang sửa
      dispatch({ type: UPDATE_STUDENT, payload: form });
    } else {
      // thêm mới
      dispatch({ type: ADD_STUDENT, payload: form });
    }

    // reset form khi thêm mới
    if (!student) {
      setForm({
        id: '',
        name: '',
        age: 0,
        gender: 'Nam',
        birthday: '',
        hometown: '',
        address: '',
      });
    }
  };

  return (
    <div className="w-1/3 p-4 border rounded-xl shadow">
      <form onSubmit={handleSubmit}>
        <h2 className="font-semibold mb-4">
          {student ? 'Sửa Sinh Viên' : 'Thêm Sinh Viên'}
        </h2>
        <div className="flex flex-col gap-4">
          <TextField
            label="Mã sinh viên"
            name="id"
            value={form.id}
            onChange={handleChange}
            error={!!errors.id}
            helperText={errors.id}
            disabled={!!student} // khi sửa thì khóa ID
          />
          <TextField
            label="Tên sinh viên"
            name="name"
            value={form.name}
            onChange={handleChange}
            error={!!errors.name}
            helperText={errors.name}
          />
          <TextField
            label="Tuổi"
            name="age"
            type="number"
            value={form.age}
            onChange={handleChange}
            error={!!errors.age}
            helperText={errors.age}
          />
          <Select name="gender" value={form.gender} onChange={handleChange}>
            <MenuItem value="Nam">Nam</MenuItem>
            <MenuItem value="Nữ">Nữ</MenuItem>
          </Select>
          <TextField
            type="date"
            label="Ngày sinh"
            name="birthday"
            value={form.birthday}
            onChange={handleChange}
            InputLabelProps={{ shrink: true }}
            error={!!errors.birthday}
            helperText={errors.birthday}
          />
          <TextField
            label="Nơi sinh"
            name="hometown"
            value={form.hometown}
            onChange={handleChange}
            error={!!errors.hometown}
            helperText={errors.hometown}
          />
          <TextField
            label="Địa chỉ"
            name="address"
            value={form.address}
            onChange={handleChange}
            error={!!errors.address}
            helperText={errors.address}
          />
          <Button type="submit" variant="contained" color="primary">
            {student ? 'Cập nhật' : 'Thêm mới'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default StudentForm;
