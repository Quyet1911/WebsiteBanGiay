// src/utils/validators.js

/**
 * Kiểm tra định dạng Email
 */
export const isValidEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

/**
 * Kiểm tra số điện thoại Việt Nam
 * (10 số, bắt đầu bằng 03, 05, 07, 08, 09)
 */
export const isValidPhone = (phone) => {
    const regex = /(84|0[3|5|7|8|9])+([0-9]{8})\b/;
    return regex.test(phone);
};

/**
 * Kiểm tra độ dài mật khẩu (tối thiểu 6 ký tự)
 */
export const isValidPassword = (password) => {
    return password && password.length >= 6;
};

/**
 * Hàm nhận diện loại đầu vào (Dùng cho ô nhập chung)
 * Trả về: 'email' | 'phone' | 'invalid'
 */
export const detectInputType = (input) => {
    if (!input) return 'invalid';
    
    if (isValidEmail(input)) {
        return 'email';
    } 
    if (isValidPhone(input)) {
        return 'phone';
    }
    return 'invalid';
};

/**
 * Kiểm tra số dương (dùng cho Giá tiền, Số lượng)
 */
export const isPositiveNumber = (num) => {
    return !isNaN(num) && Number(num) > 0;
};

/**
 * Kiểm tra số trong khoảng (dùng cho % Giảm giá: 0-100)
 */
export const isNumberInRange = (num, min, max) => {
    const val = Number(num);
    return !isNaN(val) && val >= min && val <= max;
};

/**
 * Kiểm tra ngày kết thúc phải sau ngày bắt đầu
 */
export const isEndDateValid = (startDate, endDate) => {
    if (!startDate || !endDate) return true;
    return new Date(endDate) >= new Date(startDate);
};

/**
 * Kiểm tra ngày sinh không được ở tương lai
 */
export const isValidBirthday = (dateString) => {
    if (!dateString) return true;
    const selected = new Date(dateString);
    const today = new Date();
    return selected <= today;
};