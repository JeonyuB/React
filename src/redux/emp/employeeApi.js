import { createAsyncThunk } from '@reduxjs/toolkit'
import axios from "axios";

// const url = "http://localhost:8080/app/emp" //8080: 스프링부트 백주소
const url = "http://localhost:8000/app/emp" // 8000: 파이썬 백주소

//api 함수
export const fetchGetEmployee = createAsyncThunk(
    "fetchEmployees",
    async (_, thunkAPI)=>{
        try{
            const response = await axios.get(`${url}/`)
            return response.data;
        }catch(e){
            return thunkAPI.rejectWithValue("데이터로드 실패");
        }

    }
)

export const fetchPostEmployee = createAsyncThunk(
    "fetchPostEmployee",
    async (emp, thunkAPI)=>{
        try{
            const response = await axios.post(`${url}/`, emp)
            //console.log(response.data);
            return response.data;
        }catch(e){
            return thunkAPI.rejectWithValue("데이터 전송 실패");
        }

    }
)

export const fetchDeleteEmployee = createAsyncThunk(
    "fetchDeleteEmployee",
    async (name, thunkAPI)=>{
        // console.log("clicked",name);
        try{
            const response = await axios.delete(`${url}/${name}`)
            //console.log(response.data);
            return response.data;
        }catch(e){
            return thunkAPI.rejectWithValue("데이터 전송 실패");
        }

    }
)

export const fetchUpdateEmployee = createAsyncThunk(
    "fetchUpdateEmployee",
    async (emp, thunkAPI)=>{
        try{
            const response = await axios.put(`${url}/${emp.name}`,emp)
            //console.log(response.data);
            return response.data;
        }catch(e){
            return thunkAPI.rejectWithValue("데이터 수정 실패");
        }

    }
)