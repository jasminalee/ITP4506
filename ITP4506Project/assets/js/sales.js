// 销售人员功能管理器
class SalesManager {
    constructor() {
        this.orders = [];
        this.quotes = [];
    }

    // 加载订单数据
    async loadOrders() {
        try {
            const response = await fetch('../assets/data/orders.json');
            this.orders = await response.json();
            return this.orders;
        } catch (error) {
            console.error('加载订单数据失败:', error);
            return [];
        }
    }

    // 加载报价数据
    async loadQuotes() {
        try {
            const response = await fetch('../assets/data/quotes.json');
            this.quotes = await response.json();
            return this.quotes;
        } catch (error) {
            console.error('加载报价数据失败:', error);
            return [];
        }
    }

    // 获取所有订单
    getAllOrders() {
        return this.orders;
    }

    // 获取所有报价
    getAllQuotes() {
        return this.quotes;
    }
}

// 创建全局销售人员管理器实例
const salesManager = new SalesManager();
