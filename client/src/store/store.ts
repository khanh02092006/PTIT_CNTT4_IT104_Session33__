// store.ts
import { createStore, combineReducers } from "redux";
import { reducerCart } from './reducer/reducerCart';

const rootReducer = combineReducers({
    cart: reducerCart,
});

export const store = createStore(rootReducer);
