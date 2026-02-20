import {createStore, applyMiddleware} from 'redux';
import pizzaReducer from "./pizza/PizzaReducers";
import { combineReducers } from 'redux';
import rootReducer from './rootReducer';
import logger from 'redux-logger';
import { composeWithDevTools } from 'redux-devtools-extension';
import {thunk} from 'redux-thunk';

//const store = createStore(pizzaReducer); --> when we have single reducer 

//We have to assign this store to the exntire react application

const store = createStore(rootReducer, composeWithDevTools(applyMiddleware(logger, thunk)));

export default store;
