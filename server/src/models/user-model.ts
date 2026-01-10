export type UserType = {
  id: number;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
};

// payload for jwt
export type PayloadUser = Pick<UserType, "id" | "email" | "name">;

// register request type
export type UserRegisterType = Omit<UserType, "createdAt" | "updatedAt" | "id">;

// login request type
export type UserLoginType = Pick<UserType, "email" | "password">;

// user response type
export type UserResponseType = Omit<UserType, "password">;

// to response
export const toUserResponseType = (response: UserType): UserResponseType => {
  return {
    id: response.id,
    name: response.name,
    email: response.email,
    createdAt: response.createdAt,
    updatedAt: response.updatedAt,
  };
};
