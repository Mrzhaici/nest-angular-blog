

export const REGEX_PATTERNS = {
  PHONE: /^1[3-9]\d{9}$/,
  EMAIL: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
  PASSWORD: /^(?=.*[A-Za-z])(?=.*\d)\S{8,30}$/,     // 密码必须包含字母和数字，且不能包含空格
  USER_NAME: /^[a-zA-Z0-9_\u4e00-\u9fa5]+$/,      // 用户名只能包含中文、字母、数字和下划线
}