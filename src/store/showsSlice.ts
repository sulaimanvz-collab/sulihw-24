import { createSlice } from "@reduxjs/toolkit";
import type { ShowDetails, SearchShowItem } from "../types";

import { fetchShows, fetchShowById } from "./showsThunks";
import type { RootState } from "../app/store";

export const selectSearchResults = (state: RootState) =>
  state.shows.searchResults;

export const selectSelectedShow = (state: RootState) =>
  state.shows.selectedShow;

export const selectSearchLoading = (state: RootState) =>
  state.shows.searchLoading;

export const selectShowLoading = (state: RootState) => state.shows.showLoading;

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

  extraReducers: (builder) => {
    builder

      .addCase(fetchShows.pending, (state) => {
        state.searchLoading = true;
      })

      .addCase(fetchShows.fulfilled, (state, action) => {
        state.searchLoading = false;
        state.searchResults = action.payload;
      })

      .addCase(fetchShows.rejected, (state) => {
        state.searchLoading = false;
      })

      .addCase(fetchShowById.pending, (state) => {
        state.showLoading = true;
      })

      .addCase(fetchShowById.fulfilled, (state, action) => {
        state.showLoading = false;
        state.selectedShow = action.payload;
      })

      .addCase(fetchShowById.rejected, (state) => {
        state.showLoading = false;
      });
  },
});

export const showsReducer = showsSlice.reducer;
