// 获取DOM元素
const counter = document.getElementById('counter');
const decreaseBtn = document.getElementById('decrease');
const resetBtn = document.getElementById('reset');
const increaseBtn = document.getElementById('increase');

// 初始化计数值
let count = 0;

// 更新显示和颜色
function updateCounter() {
    counter.textContent = count;
    
    // 移除所有颜色类
    counter.classList.remove('positive', 'zero', 'negative');
    
    // 根据数值添加对应的颜色类
    if (count > 0) {
        counter.classList.add('positive');
    } else if (count < 0) {
        counter.classList.add('negative');
    } else {
        counter.classList.add('zero');
    }
}

// 加分功能
function increase() {
    count++;
    updateCounter();
}

// 减分功能
function decrease() {
    count--;
    updateCounter();
}

// 重置功能
function reset() {
    count = 0;
    updateCounter();
}

// 绑定事件监听器
increaseBtn.addEventListener('click', increase);
decreaseBtn.addEventListener('click', decrease);
resetBtn.addEventListener('click', reset);

// 键盘快捷键支持（可选功能）
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' || e.key === '+') {
        increase();
    } else if (e.key === 'ArrowDown' || e.key === '-') {
        decrease();
    } else if (e.key === 'r' || e.key === 'R' || e.key === '0') {
        reset();
    }
});
