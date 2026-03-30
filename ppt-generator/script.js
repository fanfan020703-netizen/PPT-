document.addEventListener('DOMContentLoaded', () => {
    const slideTitleInput = document.getElementById('slideTitle');
    const slideContentInput = document.getElementById('slideContent');
    const slideStyleSelect = document.getElementById('slideStyle'); // 新增
    const slideLayoutSelect = document.getElementById('slideLayout'); // 新增
    const addSlideBtn = document.getElementById('addSlideBtn');
    const clearSlidesBtn = document.getElementById('clearSlidesBtn');
    const slidesContainer = document.getElementById('slidesContainer');

    let slides = []; // Array to store slide data

    // Function to render all slides
    function renderSlides() {
        slidesContainer.innerHTML = ''; // Clear existing slides
        slides.forEach((slide, index) => {
            const slideCard = document.createElement('div');
            slideCard.classList.add('slide-card');
            // 根据存储的风格和排版添加 CSS 类
            slideCard.classList.add(slide.style);
            slideCard.classList.add(slide.layout);

            const title = document.createElement('h3');
            title.textContent = slide.title;
            slideCard.appendChild(title);

            // 只有当排版不是 'title-only' 且有内容时才显示列表
            if (slide.layout !== 'title-only' && slide.content.length > 0) {
                const ul = document.createElement('ul');
                slide.content.forEach(item => {
                    const li = document.createElement('li');
                    li.textContent = item;
                    ul.appendChild(li);
                });
                slideCard.appendChild(ul);
            }

            const deleteBtn = document.createElement('button');
            deleteBtn.classList.add('delete-btn');
            deleteBtn.textContent = '删除';
            deleteBtn.addEventListener('click', () => {
                deleteSlide(index);
            });
            slideCard.appendChild(deleteBtn);

            slidesContainer.appendChild(slideCard);
        });
    }

    // Function to add a new slide
    addSlideBtn.addEventListener('click', () => {
        const title = slideTitleInput.value.trim();
        const content = slideContentInput.value.split('\n').map(item => item.trim()).filter(item => item !== '');
        const style = slideStyleSelect.value; // 获取选中的风格
        const layout = slideLayoutSelect.value; // 获取选中的排版

        if (title || content.length > 0) {
            slides.push({ title, content, style, layout }); // 将风格和排版也保存起来
            slideTitleInput.value = '';
            slideContentInput.value = '';
            // 不重置 style 和 layout 选择，以便用户连续使用相同的设置
            renderSlides();
        } else {
            alert('请输入幻灯片标题或内容！');
        }
    });

    // Function to delete a slide
    function deleteSlide(index) {
        slides.splice(index, 1);
        renderSlides();
    }

    // Function to clear all slides
    clearSlidesBtn.addEventListener('click', () => {
        if (confirm('确定要清空所有幻灯片吗？')) {
            slides = [];
            renderSlides();
        }
    });

    // Initial render (in case there's pre-existing data, though not in this simple version)
    renderSlides();
});