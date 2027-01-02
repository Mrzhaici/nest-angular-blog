

export interface LoginUserModel {
  email: string,
  password: string,
}

export interface UserResponseDto {
  id: string;
  username: string;
  role: string;
  email: string | null;
  phone?: string | null;
  birthday?: string | null;
  sex: string;
  avatar?: string | null;
  bio?: string | null
  createDate: Date;
  updateDate: Date;
}