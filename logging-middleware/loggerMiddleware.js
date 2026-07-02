import axios from "axios";
import { getAuthToken } from "./auth.js";

const LOG_API = "http://4.224.186.213/evaluation-service/logs";

export async function Log(stack, level, packageName, message) {
    try {
        const token = getAuthToken();

        if (!token) {
            throw new Error("Authorization token not found.");
        }

        const response = await axios.post(
            LOG_API,
            {
                stack,
                level,
                package: packageName,
                message
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            }
        );

        console.log("Log Created Successfully");
        console.log(response.data);

        return response.data;
    } catch (error) {
        if (error.response) {
            console.log("Status:", error.response.status);
            console.log("Response:", error.response.data);
        } else {
            console.log(error.message);
        }
    }
}