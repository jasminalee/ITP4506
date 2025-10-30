// 客户功能管理器
class CustomerManager {
    constructor() {
        this.toys = [];
        this.wishlist = this.loadWishlist();
        this.currentToy = null;
    }

    // 加载玩具数据
    async loadToys() {
        try {
            const response = await fetch('../../assets/data/toys.json');
            this.toys = await response.json();
            return this.toys;
        } catch (error) {
            console.error('加载玩具数据失败:', error);
            return [];
        }
    }

    // 加载心愿单
    loadWishlist() {
        const wishlist = localStorage.getItem('wishlist');
        return wishlist ? JSON.parse(wishlist) : [];
    }

    // 保存心愿单
    saveWishlist() {
        localStorage.setItem('wishlist', JSON.stringify(this.wishlist));
        this.updateWishlistCount();
    }

    // 更新心愿单计数显示
    updateWishlistCount() {
        const count = this.wishlist.length;
        $('#wishlist-count').text(count);
    }

    // 渲染玩具网格
    renderToys(toys) {
        const container = $('#toys-container');
        container.empty();

        if (toys.length === 0) {
            container.html('<p class="no-toys">暂无玩具数据</p>');
            return;
        }

        toys.forEach(toy => {
            const toyCard = `
                <div class="toy-card" data-id="${toy.id}">
                    <div class="toy-image">玩具图片</div>
                    <div class="toy-info">
                        <h3>${toy.name}</h3>
                        <p class="toy-price">HK$${toy.price.toFixed(2)}</p>
                        <p class="toy-category">${toy.category}</p>
                        <div class="toy-actions">
                            <button class="btn-primary view-details-btn" data-id="${toy.id}">查看详情</button>
                            <button class="btn-secondary add-wishlist-btn" data-id="${toy.id}">加入心愿单</button>
                        </div>
                    </div>
                </div>
            `;
            container.append(toyCard);
        });

        // 绑定事件
        this.bindToyEvents();
    }

    // 绑定玩具卡片事件
    bindToyEvents() {
        $('.view-details-btn').on('click', (e) => {
            const id = $(e.target).data('id');
            this.showToyDetails(id);
        });

        $('.add-wishlist-btn').on('click', (e) => {
            const id = $(e.target).data('id');
            this.addToWishlist(id);
        });

        $('.toy-card').on('click', (e) => {
            if (!$(e.target).hasClass('btn-primary') && !$(e.target).hasClass('btn-secondary')) {
                const id = $(e.currentTarget).data('id');
                this.showToyDetails(id);
            }
        });
    }

    // 显示玩具详情
    showToyDetails(id) {
        const toy = this.toys.find(t => t.id === id);
        if (!toy) return;

        this.currentToy = toy;

        $('#modal-toy-image').attr('src', toy.image || '').text(toy.image ? '' : '玩具图片');
        $('#modal-toy-name').text(toy.name);
        $('#modal-toy-price').text(`HK$${toy.price.toFixed(2)}`);
        $('#modal-toy-category').text(`分类: ${toy.category}`);
        $('#modal-toy-material').text(`材质: ${toy.material}`);
        $('#modal-toy-description').text(toy.description);

        $('#add-to-wishlist-btn').data('id', toy.id);

        $('#toy-modal').show();
    }

    // 关闭模态框
    closeToyModal() {
        $('#toy-modal').hide();
    }

    // 添加到心愿单
    addToWishlist(id) {
        const toy = this.toys.find(t => t.id === id);
        if (!toy) return;

        // 检查是否已存在
        const existingItem = this.wishlist.find(item => item.id === id);
        if (existingItem) {
            alert('该玩具已在心愿单中');
            return;
        }

        // 添加到心愿单
        const wishlistItem = {
            id: toy.id,
            name: toy.name,
            price: toy.price,
            image: toy.image,
            category: toy.category,
            quantity: 1,
            options: {
                color: '默认',
                size: '标准'
            }
        };

        this.wishlist.push(wishlistItem);
        this.saveWishlist();

        // 如果在模态框中操作，显示提示
        if ($('#toy-modal').is(':visible')) {
            alert('已添加到心愿单');
        } else {
            // 在卡片上显示提示
            const button = $(`.add-wishlist-btn[data-id="${id}"]`);
            const originalText = button.text();
            button.text('已添加').prop('disabled', true);
            setTimeout(() => {
                button.text(originalText).prop('disabled', false);
            }, 2000);
        }
    }

    // 渲染心愿单
    renderWishlist() {
        const container = $('.wishlist-items');
        container.empty();

        if (this.wishlist.length === 0) {
            container.html('<p class="no-items">心愿单为空</p>');
            return;
        }

        this.wishlist.forEach(item => {
            const wishlistItem = `
                <div class="wishlist-item" data-id="${item.id}">
                    <div class="wishlist-item-image">玩具图片</div>
                    <div class="wishlist-item-details">
                        <div class="wishlist-item-header">
                            <h3 class="wishlist-item-name">${item.name}</h3>
                            <p class="wishlist-item-price">HK$${item.price.toFixed(2)}</p>
                        </div>
                        <div class="wishlist-item-options">
                            <div class="option-group">
                                <label>颜色</label>
                                <select class="color-select" data-id="${item.id}">
                                    <option value="默认" ${item.options.color === '默认' ? 'selected' : ''}>默认</option>
                                    <option value="红色" ${item.options.color === '红色' ? 'selected' : ''}>红色</option>
                                    <option value="蓝色" ${item.options.color === '蓝色' ? 'selected' : ''}>蓝色</option>
                                    <option value="绿色" ${item.options.color === '绿色' ? 'selected' : ''}>绿色</option>
                                </select>
                            </div>
                            <div class="option-group">
                                <label>尺寸</label>
                                <select class="size-select" data-id="${item.id}">
                                    <option value="标准" ${item.options.size === '标准' ? 'selected' : ''}>标准</option>
                                    <option value="大号" ${item.options.size === '大号' ? 'selected' : ''}>大号</option>
                                    <option value="小号" ${item.options.size === '小号' ? 'selected' : ''}>小号</option>
                                </select>
                            </div>
                            <div class="option-group">
                                <label>数量</label>
                                <input type="number" class="quantity-input" data-id="${item.id}" 
                                       value="${item.quantity}" min="1" max="99">
                            </div>
                        </div>
                        <div class="wishlist-item-actions">
                            <button class="btn-primary order-btn" data-id="${item.id}">下单</button>
                            <button class="btn-secondary remove-btn" data-id="${item.id}">移除</button>
                        </div>
                    </div>
                </div>
            `;
            container.append(wishlistItem);
        });

        // 绑定心愿单事件
        this.bindWishlistEvents();
    }

    // 绑定心愿单事件
    bindWishlistEvents() {
        $('.color-select, .size-select').on('change', (e) => {
            const id = $(e.target).data('id');
            const optionType = $(e.target).hasClass('color-select') ? 'color' : 'size';
            const value = $(e.target).val();

            const item = this.wishlist.find(item => item.id === id);
            if (item) {
                item.options[optionType] = value;
                this.saveWishlist();
            }
        });

        $('.quantity-input').on('change', (e) => {
            const id = $(e.target).data('id');
            const quantity = parseInt($(e.target).val()) || 1;

            const item = this.wishlist.find(item => item.id === id);
            if (item) {
                item.quantity = quantity;
                this.saveWishlist();
            }
        });

        $('.remove-btn').on('click', (e) => {
            const id = $(e.target).data('id');
            this.removeFromWishlist(id);
        });

        $('.order-btn').on('click', (e) => {
            const id = $(e.target).data('id');
            this.proceedToOrder(id);
        });
    }

    // 从心愿单移除
    removeFromWishlist(id) {
        this.wishlist = this.wishlist.filter(item => item.id !== id);
        this.saveWishlist();
        this.renderWishlist();
    }

    // 前往下单
    proceedToOrder(id) {
        // 保存当前要下单的商品到本地存储
        const item = this.wishlist.find(item => item.id === id);
        if (item) {
            localStorage.setItem('orderItem', JSON.stringify(item));
            window.location.href = 'order-submit.html';
        }
    }
}

// 创建全局客户管理器实例
const customerManager = new CustomerManager();

// 初始化浏览页面
function initializeBrowsePage() {
    customerManager.loadToys().then(toys => {
        customerManager.renderToys(toys);
        customerManager.updateWishlistCount();
    });

    // 绑定分类筛选事件
    $('.filter-btn').on('click', function() {
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');

        const category = $(this).data('category');
        filterToysByCategory(category);
    });

    // 绑定模态框关闭事件
    $('.close').on('click', function() {
        customerManager.closeToyModal();
    });

    $('#add-to-wishlist-btn').on('click', function() {
        const id = $(this).data('id');
        customerManager.addToWishlist(id);
    });

    // 点击模态框外部关闭
    $(window).on('click', function(event) {
        if (event.target.id === 'toy-modal') {
            customerManager.closeToyModal();
        }
    });
}

// 按分类筛选玩具
function filterToysByCategory(category) {
    customerManager.loadToys().then(allToys => {
        if (category === 'all') {
            customerManager.renderToys(allToys);
        } else {
            const filteredToys = allToys.filter(toy => toy.category === category);
            customerManager.renderToys(filteredToys);
        }
    });
}

// 初始化心愿单页面
function initializeWishlistPage() {
    customerManager.updateWishlistCount();
    customerManager.renderWishlist();

    // 返回浏览页面
    $('#continue-shopping').on('click', function() {
        window.location.href = 'browse-toys.html';
    });
}
