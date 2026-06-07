import axios from "axios";

//login by password func
export const loginWithPassword = async (emailOrPhone, password)=>{
    try{
        const response=await axios.post('api/auth',{
            action:'login',
            emailOrPhone,
            password,
        });
        return response.data;

    }catch(error){
        throw new Error(error.response?.data?.message || "خطا در ورود");
    }
}

//request OTP
export const sendOtp= async(phone)=>{
    try{
        const response= await axios.post('api/auth',{
            action:'send_otp',
            phone,
        });
        return response.data;
    }catch(error){
        throw new Error(error.response?.data?.message || 'خطا در ارسال کد');
    }
};

