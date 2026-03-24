import { createSlice, type PayloadAction } from "@reduxjs/toolkit";      
import type { FilterType, Note } from "../types";
import { v4 as uuidv4 } from "uuid";

interface NotesState {
    notes: Note[];
    filter: FilterType;
    search: string;
}

const initialState: NotesState = {
    notes: [],
    filter: "ALL",
    search: "",
}

const notesSlice  = createSlice({
    name :"notes",
    initialState,
    reducers: {
        addNote:(state,action:PayloadAction<{title: string; description: string}>) =>{
            state.notes.push({
                id:uuidv4(),
                title:action.payload.title,
                description:action.payload.description,
                completed:false,
                createdAt:new Date().toISOString(),
            
            })
        },

        deleteNote:(state,action:PayloadAction<string>) =>{
            state.notes=state.notes.filter((note)=>note.id !== action.payload)
        },

        toggleNote:(state,action:PayloadAction<string>)=>{
            const note = state.notes.find((n)=> n.id === action.payload)
            if (note) note.completed = !note.completed;
        },
        setFilter:(state,action:PayloadAction<FilterType>)=>{
            state.filter=action.payload;
        },
        setSearch:(state,action:PayloadAction<string>)=>{
            state.search=action.payload;
        }

    },

})

export const {addNote, deleteNote, toggleNote, setFilter, setSearch} = notesSlice.actions;
export default notesSlice.reducer;