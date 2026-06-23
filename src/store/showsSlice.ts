import { createSlice } from "@reduxjs/toolkit";
import type { ShowDetails, SearchShowItem } from "../types";

interface ShowsState {
  searchResults: SearchShowItem[];
  selectedShow: ShowDetails | null;

  searchLoading: boolean;
  showLoading: boolean;
}

const initialState: ShowsState = {
  searchResults: [],
  selectedShow: null,

  searchLoading: false,
  showLoading: false,
};

const showsSlice = createSlice({
  name: "shows",
  initialState,
  reducers: {},
});

export const showsReducer = showsSlice.reducer;
