import { configureStore } from '@reduxjs/toolkit'
import QnaSlice from './Slices/QnaSlice'


export default configureStore({
  reducer: {
    QNA : QnaSlice
  },
})