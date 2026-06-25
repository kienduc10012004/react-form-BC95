import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  studentList: [
    {
      maSV: "122345671",
      hoTen: "Nguyễn Văn A",
      soDienThoai: "09381111111",
      email: "nguyenvana@gmail.com",
    },
    {
      maSV: "112345672",
      hoTen: "Nguyễn Văn B",
      soDienThoai: "09382223222",
      email: "nguyenvanb@gmail.com",
    },
  ],
  editingStudent: null,
};

const studentSlice = createSlice({
  name: "students",
  initialState,
  reducers: {
    addStudent: (state, action) => {
      state.studentList.push(action.payload);
    },

    deleteStudent: (state, action) => {
      state.studentList = state.studentList.filter(
        (sv) => sv.maSV !== action.payload
      );
    },

    setEditingStudent: (state, action) => {
      state.editingStudent = action.payload;
    },

    updateStudent: (state, action) => {
      const index = state.studentList.findIndex(
        (sv) => sv.maSV === action.payload.maSV
      );

      if (index !== -1) {
        state.studentList[index] = action.payload;
      }

      state.editingStudent = null;
    },

    clearEditingStudent: (state) => {
      state.editingStudent = null;
    },
  },
});

export const {
  addStudent,
  deleteStudent,
  setEditingStudent,
  updateStudent,
  clearEditingStudent,
} = studentSlice.actions;

export default studentSlice.reducer;