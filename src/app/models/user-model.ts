export interface userModel {
    username: string;
    email: string;
    password: string;
    role: string; // optional, defaults to 'user'
    created_date: Date; // defaults to current date
    _id: string; // defaults to Date.now
    
}
export interface userRegisterModel {
    username: string|null;
    email: string |null;
    password: string |null;
}

export interface userLoginRequest {
    email: string |null;
    password: string |null;
}
export interface LoginUser {
  username: string;
  email: string;
  role: string;
}
export interface userLoginResponse {
    user:LoginUser;
    message:string;
    token:string;
    refreshToken:string;
}