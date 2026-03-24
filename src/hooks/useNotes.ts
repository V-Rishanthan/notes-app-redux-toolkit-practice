import { useSelector } from "react-redux";
import type { RootState } from "../app/store";



export const useNotes = () => useSelector((state: RootState) => state.notes);