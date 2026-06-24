import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

import type { SearchShowItem, ShowDetails } from "../types";

export const fetchShows = createAsyncThunk<SearchShowItem[], string>(
  "shows/fetchShows",
  async (query) => {
    const response = await axios.get<SearchShowItem[]>(
      `https://api.tvmaze.com/search/shows?q=${query}`,
    );

    return response.data;
  },
);

export const fetchShowById = createAsyncThunk<ShowDetails, string>(
  "shows/fetchShowById",
  async (id) => {
    const response = await axios.get<ShowDetails>(
      `https://api.tvmaze.com/shows/${id}`,
    );

    return response.data;
  },
);
