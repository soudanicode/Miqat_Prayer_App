import { useEffect, createContext } from "react";
import axios from "axios";
import { reducerContext } from "../reducers/main-reducer";
const { states, setStates } = React.useContext(reducerContext);
   