// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 获取元素
    const revealBtn = document.getElementById('revealBtn');
    const specialMessage = document.getElementById('specialMessage');
    
    // 安全检查：如果关键元素不存在则不继续执行（防止页面报错）
    if (!revealBtn || !specialMessage) {
        return;
    }
    
    // 确保特殊消息初始为隐藏（以防 HTML/CSS 未设置）
    specialMessage.style.display = 'none';
    
    // 创建背景爱心
    createBackgroundHearts();
    
    // 点击按钮显示特殊消息
    revealBtn.addEventListener('click', function() {
        // 添加按钮点击效果
        this.classList.add('clicked');
        
        // 切换显示状态
        if (specialMessage.style.display === 'block') {
            specialMessage.style.display = 'none';
            this.textContent = '点击 reveal 我的心意';
            this.classList.remove('clicked');
        } else {
            specialMessage.style.display = 'block';
            this.textContent = '隐藏我的心意';
            
            // 添加一些浪漫的粒子效果
            createHearts();
            
            // 添加打字机效果到特殊消息
            setTimeout(() => {
                typeWriterEffect();
            }, 500);
        }
    });
    
    // 创建背景爱心
    function createBackgroundHearts() {
        const background = document.querySelector('.hearts-background');
        
        // 创建多个浮动的爱心
        for (let i = 0; i < 15; i++) {
            const heart = document.createElement('div');
            heart.className = 'heart-bg';
            
            // 随机位置
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = Math.random() * 100 + '%';
            
            // 隨机动画延迟
            heart.style.animationDelay = Math.random() * 4 + 's';
            
            background.appendChild(heart);
        }
    }
    
    // 创建飘落的爱心
    function createHearts() {
        const container = document.querySelector('.container');
        
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.className = 'floating-heart';
                heart.innerHTML = '❤';
                heart.style.left = Math.random() * 100 + '%';
                heart.style.fontSize = (Math.random() * 25 + 15) + 'px';
                heart.style.color = getRandomColor();
                heart.style.animationDuration = (Math.random() * 4 + 3) + 's';
                heart.style.opacity = Math.random() * 0.5 + 0.5;
                heart.style.animationDelay = Math.random() * 2 + 's';
                container.appendChild(heart);
                
                // 动画结束后移除元素
                setTimeout(() => {
                    if (heart.parentNode) {
                        heart.parentNode.removeChild(heart);
                    }
                }, 7000);
            }, i * 100);
        }
    }
    
    // 获取随机颜色
    function getRandomColor() {
        const colors = ['#ff6b9d', '#ff8e53', '#ff6b6b', '#ff9ff3', '#f368e0', '#ffb6c1'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    // 打字机效果
    function typeWriterEffect() {
        const messageElements = specialMessage.querySelectorAll('p');
        messageElements.forEach((element, index) => {
            const text = element.innerHTML;
            element.innerHTML = '';
            
            let i = 0;
            const speed = 100; // 打字速度（毫秒）
            
            setTimeout(() => {
                function typeWriter() {
                    if (i < text.length) {
                        element.innerHTML += text.charAt(i);
                        i++;
                        setTimeout(typeWriter, speed);
                    }
                }
                
                typeWriter();
            }, index * 1000); // 每个段落之间延迟1秒
        });
    }
});

// 添加飘落爱心的样式
const style = document.createElement('style');
style.textContent = `
    .floating-heart {
        position: absolute;
        top: -50px;
        font-size: 20px;
        z-index: 100;
        animation: fall linear forwards;
        pointer-events: none;
        text-shadow: 0 0 5px rgba(0, 0, 0, 0.3);
    }
    
    @keyframes fall {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(105vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes float {
        0%, 100% {
            transform: translateY(0) rotate(-45deg);
        }
        50% {
            transform: translateY(-20px) rotate(-45deg);
        }
    }
    
    /* 按钮点击效果 */
    .clicked {
        animation: buttonClick 0.3s ease;
    }
    
    @keyframes buttonClick {
        0% { transform: scale(1); }
        50% { transform: scale(0.95); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);