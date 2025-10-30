// 报价管理器
class QuoteManager {
    constructor() {
        this.quotes = [];
        this.loadQuotes();
    }

    // 加载报价数据
    async loadQuotes() {
        try {
            const response = await fetch('../assets/data/quotes.json');
            this.quotes = await response.json();
        } catch (error) {
            console.error('加载报价数据失败:', error);
            this.quotes = [];
        }
    }

    // 获取所有报价申请
    getAllQuotes() {
        return this.quotes;
    }

    // 根据状态获取报价
    getQuotesByStatus(status) {
        return this.quotes.filter(quote => quote.status === status);
    }

    // 获取客户报价历史
    getCustomerQuotes(customerId) {
        return this.quotes.filter(quote => quote.customerId === customerId);
    }

    // 更新报价状态
    updateQuoteStatus(quoteId, status, quoteDetails = {}) {
        const quote = this.quotes.find(q => q.quoteId === quoteId);
        if (quote) {
            quote.status = status;
            quote.quoteDetails = { ...quote.quoteDetails, ...quoteDetails };
            quote.responseDate = new Date().toISOString();
            return { success: true, quote: quote };
        }
        return { success: false, message: '报价不存在' };
    }

    // 获取报价详情
    getQuoteById(quoteId) {
        return this.quotes.find(q => q.quoteId === quoteId);
    }
}

// 创建全局报价管理器实例
const quoteManager = new QuoteManager();
