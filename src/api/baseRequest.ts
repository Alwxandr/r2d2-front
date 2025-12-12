import axios, { AxiosError } from "axios";
import { StringObject } from '../entities/BaseTypes';

export async function baseGetRequest(path: string, params?: StringObject) {
    const token = localStorage.getItem('access_token');
    try {
        const response = await axios.get(
            process.env.REACT_APP_API_URL + path,
            {
                params,
                headers: {
                    'Authorization': `${token}`
                }
            },

        );
        return response.data;
    } catch (e: unknown) {
        const error = e as AxiosError;
        console.log(error.response?.status)
        if (error.response?.status === 401) {
            localStorage.removeItem('access_token');

        }
        alert(JSON.stringify(error.response?.data));
    }
}
export async function basePostRequest(path: string, body: any) {
    const token = localStorage.getItem('access_token');
    try {
        const response = await axios.post(
            process.env.REACT_APP_API_URL + path,
            body,
            {
                headers: {
                    'Authorization': `${token}`
                }
            }
        );
        return response.data;
    } catch (e: unknown) {
        const error = e as AxiosError;
        // console.log(error.response?.status)
        if (error.response?.status === 401) {
            localStorage.removeItem('access_token');

        }
        throw new Error(error.response?.data as string)
        alert(JSON.stringify(error.response?.data))
    }
}
export async function basePutRequest(path: string, body: any, token?: string) {
    try {
        const response = await axios.put(
            process.env.REACT_APP_API_URL + path,
            body,
            {
                headers: {
                    'Authorization': `${token}`
                }
            }
        );
        return response.data;
    } catch (e: any) {
        const error = e as AxiosError;
        alert(JSON.stringify(error.response?.data));
    }
}

export async function baseDeleteRequest(path: string, id: number, token?: string) {

    try {
        const response = await axios.delete(
            process.env.REACT_APP_API_URL + path + `/${id}`,
            {
                headers: {
                    'Authorization': `${token}`
                }
            }
        );
        return response.data;
    } catch (e: unknown) {
        const error = e as AxiosError;
        alert(JSON.stringify(error.response?.data));
    }
}