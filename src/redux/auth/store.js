import { configureStore } from "@reduxjs/toolkit";
import authReducre from "./authSlice";

const autheStore=configureStore(
    {
        reducer:authReducre
    }
);