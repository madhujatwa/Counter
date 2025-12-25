import { createStore } from "redux";
import creatReducer from "./reducer";

const counterStore=createStore(creatReducer);

export default counterStore;