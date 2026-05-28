import { combineReducers, configureStore } from "@reduxjs/toolkit"
import { persistReducer, persistStore } from "redux-persist"
import { studentSlice } from "./slices/student-slice"

const storage = {
    getItem: (key: string) => Promise.resolve(localStorage.getItem(key)),
    setItem: (key: string, value: string) => Promise.resolve(localStorage.setItem(key, value)),
    removeItem: (key: string) => Promise.resolve(localStorage.removeItem(key)),
}

const config = {
    key: 'root',
    storage
}

const root = combineReducers({
    student: studentSlice.reducer
})

const reducer = persistReducer(config, root);

export const store = configureStore({
    reducer,
    middleware: (defaultMiddleware) => (
        defaultMiddleware({
            serializableCheck: false
        })
    )
})

export const persistor = persistStore(store)