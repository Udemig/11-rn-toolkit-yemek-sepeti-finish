import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getCategories, getRestaurants } from "../../services/restaurantService";

// createAsyncThunk: asenkron işlemler için kullanılan otomatik olarak pending, fullfilled, rejected aksiyonlarını dispatch eden aksiyon türü
export const fetchCategories = createAsyncThunk("restaurant/fetchCategories", async () => {
  // api isteğini at
  const res = await getCategories();
  // aksiyonun payload'ını return et
  return res;
});

export const fetchRestaurants = createAsyncThunk("restaurant/fetchRestaurants", async () => {
  // api isteğini at
  const res = await getRestaurants();
  // aksiyonun payload'ını return et
  return res;
});

const initialState = {
  restaurants: [],
  categories: [],
  selectedCategory: "Tümü",
  searchText: "",
  loading: false,
  error: null,
  categoriesLoading: false,
  categoriesError: null,
};

const restaurantSlice = createSlice({
  name: "resturant",
  initialState,
  reducers: {
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setSearchText: (state, action) => {},
    clearFilters: (state, action) => {},
  },
  // thunk aksiyonlarını ele almak için:
  extraReducers: (builder) => {
    builder.addCase(fetchCategories.pending, (state, action) => {
      state.categoriesLoading = true;
      state.categoriesError = null;
    });
    builder.addCase(fetchCategories.rejected, (state, action) => {
      state.categoriesLoading = false;
      state.categoriesError = action.error.message;
    });
    builder.addCase(fetchCategories.fulfilled, (state, action) => {
      state.categoriesLoading = false;
      state.categories = action.payload;
    });
    builder.addCase(fetchRestaurants.pending, (state, action) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchRestaurants.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    });
    builder.addCase(fetchRestaurants.fulfilled, (state, action) => {
      state.loading = false;
      state.restaurants = action.payload;
    });
  },
});

export const { setSelectedCategory, setSearchText, clearFilters } = restaurantSlice.actions;

export default restaurantSlice.reducer;
