import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './features/counterSlice.ts'

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    // Add more slices here as your app grows
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

