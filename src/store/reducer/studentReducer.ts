import type { Student } from "./type";

interface StudentState {
    student: Student[];
}

const initialStudent: StudentState = {
    student: [],
}

export const ADD_STUDENT = "ADD_STUDENT";
export const REMOVE_STUDENT = "REMOVE_STUDENT";

export const addStudent = (student: Student) => ({
    type: ADD_STUDENT,
    payload: student,
})

export const removeStudent = (id: string) => ({
    type: REMOVE_STUDENT,
    payload: id,
})

export const UPDATE_STUDENT = "UPDATE_STUDENT";

export const updateStudent = (student: Student) => ({
  type: UPDATE_STUDENT,
  payload: student,
});

type Action = { type: string, payload ?: any}

export function studentReducer(state = initialStudent, action: Action): StudentState {
    switch (action.type) {
        case ADD_STUDENT:
            return {
                ...state,
                student: [ ...state.student, action.payload],
            }
        
        case REMOVE_STUDENT:
            console.log("State before", state.student);
            console.log("Remove id", action.payload);
            
            
            return {
                ...state,
                student: state.student.filter((s) => s.id !== action.payload),
            }
        case UPDATE_STUDENT:
            return {
                ...state,
                student: state.student.map((s) =>
                s.id === action.payload.id ? action.payload : s
                ),
            };
        default:
            return state;
    }
}