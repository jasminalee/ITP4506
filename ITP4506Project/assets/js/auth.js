// assets/js/auth.js
class AuthManager {
    constructor() {
        this.users = [];
        this.loadUsers();
    }

    async loadUsers() {
        try {
            const response = await fetch('../assets/data/users.json');
            this.users = await response.json();
        } catch (error) {
            console.error('加载用户数据失败:', error);
            // 使用默认用户数据作为备用
            this.users = [
                {
                    "id": 1,
                    "role": "customer",
                    "name": "张三",
                    "email": "zhangsan@example.com",
                    "phone": "91234567",
                    "password": "password123"
                },
                {
                    "id": 2,
                    "role": "salesperson",
                    "staffNumber": "S1234",
                    "name": "李四",
                    "email": "lisi@company.com",
                    "phone": "61234567",
                    "password": "salespass456"
                }
            ];
        }
    }

    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    validatePhone(phone) {
        const re = /^[6|9]\d{7}$/;
        return re.test(phone);
    }

    validatePassword(password) {
        return password.length >= 8;
    }

    validateStaffNumber(staffNumber) {
        const re = /^S\d{4}$/;
        return re.test(staffNumber);
    }

    isEmailExists(email) {
        return this.users.some(user => user.email === email);
    }

    async login(email, password, role) {
        if (this.users.length === 0) {
            await this.loadUsers();
        }

        const user = this.users.find(u =>
            u.email === email &&
            u.password === password &&
            u.role === role
        );

        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            return { success: true, user: user };
        } else {
            return { success: false, message: '邮箱或密码错误' };
        }
    }

    async register(userData) {
        if (this.users.length === 0) {
            await this.loadUsers();
        }

        // 验证数据
        if (!userData.name || !userData.email || !userData.phone || !userData.password) {
            return { success: false, message: '请填写所有必填字段' };
        }

        if (!this.validateEmail(userData.email)) {
            return { success: false, message: '邮箱格式无效' };
        }

        if (!this.validatePhone(userData.phone)) {
            return { success: false, message: '手机号格式无效（应为8位，以6或9开头）' };
        }

        if (!this.validatePassword(userData.password)) {
            return { success: false, message: '密码长度至少8位' };
        }

        if (userData.role === 'salesperson' && (!userData.staffNumber || !this.validateStaffNumber(userData.staffNumber))) {
            return { success: false, message: '员工编号格式无效（应为S+4位数字）' };
        }

        if (this.isEmailExists(userData.email)) {
            return { success: false, message: '该邮箱已注册' };
        }

        // 生成新用户ID
        const newId = this.users.length > 0 ? Math.max(...this.users.map(u => u.id)) + 1 : 1;

        // 创建新用户
        const newUser = {
            id: newId,
            ...userData
        };

        this.users.push(newUser);

        return { success: true, message: '注册成功！' };
    }

    isLoggedIn() {
        return !!localStorage.getItem('currentUser');
    }

    getCurrentUser() {
        const userStr = localStorage.getItem('currentUser');
        return userStr ? JSON.parse(userStr) : null;
    }

    logout() {
        localStorage.removeItem('currentUser');
    }
}

const authManager = new AuthManager();
