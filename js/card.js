document.addEventListener('DOMContentLoaded', function() {
    // 说明：AI初始方案通过HTML行内 style="display:none" + JS改 style.display 控制展开，
    // 但作业要求禁止行内样式。此处改为“切换 class + 外部CSS 控制显示/隐藏”。
    const cards = document.querySelectorAll('.beast-card');

    cards.forEach(card => {
        const detail = card.querySelector('.detail');
        if (!detail) {
            return;
        }

        // 初始隐藏逻辑改为使用 HTML 属性 hidden，保证第一次点击是“展开”
        if (!detail.hasAttribute('hidden')) {
            detail.setAttribute('hidden', 'hidden');
        }

        const toggle = () => {
            if (detail.hasAttribute('hidden')) {
                detail.removeAttribute('hidden');
            } else {
                detail.setAttribute('hidden', 'hidden');
            }
        };

        card.addEventListener('click', toggle);

        card.setAttribute('tabindex', '0');
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggle();
            }
        });
    });
});
