// 高级版页面交互功能
document.addEventListener('DOMContentLoaded', function() {
    console.log('页面加载完成');
    
    // 导航栏平滑滚动
    setupSmoothScroll();
    
    // 按钮点击事件
    setupButtonEvents();
    
    // 特效动画
    setupAnimations();
    
    // 移除参考图片容器（开发完成后）
    // document.querySelector('.reference-container').remove();
});

// 平滑滚动功能
function setupSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 按钮点击事件
function setupButtonEvents() {
    const buttons = document.querySelectorAll('button');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent;
            
            // 根据按钮文本执行不同操作
            switch(buttonText) {
                case '立即开始':
                case '选择此方案':
                case '联系我们':
                case '推荐':
                    alert(`您选择了: ${buttonText}`);
                    break;
                default:
                    console.log(`点击了按钮: ${buttonText}`);
            }
            
            // 添加点击效果
            this.classList.add('clicked');
            setTimeout(() => {
                this.classList.remove('clicked');
            }, 300);
        });
    });
}

// 动画效果
function setupAnimations() {
    // 监听滚动事件，为元素添加进入视窗的动画
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // 观察需要动画的元素
    const animateElements = document.querySelectorAll('.feature-card, .pricing-card, .testimonial-card');
    animateElements.forEach(el => {
        el.classList.add('animate-init');
        observer.observe(el);
    });
}

// 工具函数：检测元素是否在视窗内
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// 页面初始化
function initPage() {
    // 初始化页面功能
    console.log('页面初始化完成');
}

// 窗口大小改变时的处理
window.addEventListener('resize', function() {
    // 响应式处理
});