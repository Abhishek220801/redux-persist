import { createSlice } from "@reduxjs/toolkit";

interface StudentInterface {
    fullname: '',
    email: '',
    mobile: '',
    address: ''
}

const initialState: StudentInterface[] = []

export const studentSlice = createSlice({
    name: "student",
    initialState,
    reducers: {
        createStudent: () => {
            console.log("hello")
        },
        updateStudent: () => {
            console.log("hello")
        },
        deleteStudent: () => {
            console.log("hello")
        }
    }
})

export const {createStudent, updateStudent, deleteStudent} = studentSlice.actions

export default studentSlice.reducer;
