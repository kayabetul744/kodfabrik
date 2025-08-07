// javascript Course Logic - Interactive Learning System

class javascriptCourse {
    constructor() {
        this.currentChapter = 0;
        this.currentQuestion = 0;
        this.progress = this.loadProgress();
        this.initializeUI();
        this.setupEventListeners();
    }

    loadProgress() {
        try {
            const saved = localStorage.getItem('javascript-course-progress');
            if (saved) {
                return JSON.parse(saved);
            }
        } catch (error) {
            console.log('localStorage yükleme hatası, sıfırlanıyor...');
        }
        return {
            chapter1: 0,
            chapter2: 0,
            chapter3: 0,
            chapter4: 0,
            total: 0
        };
    }

    saveProgress() {
        try {
            localStorage.setItem('javascript-course-progress', JSON.stringify(this.progress));
        } catch (error) {
            console.log('localStorage kaydetme hatası');
        }
    }

    initializeUI() {
        this.updateProgressBar();
        this.updateChapterCards();
    }

    updateProgressBar() {
        const progressBar = document.getElementById('progress-bar');
        const progressText = document.getElementById('progress-text');
        const percentage = (this.progress.total / 100) * 100;
        
        if (progressBar) progressBar.style.width = `${percentage}%`;
        if (progressText) progressText.textContent = `${this.progress.total}/100`;
    }

    updateChapterCards() {
        for (let i = 1; i <= 4; i++) {
            const card = document.querySelector(`[data-chapter="${i}"]`);
            const progress = document.getElementById(`chapter${i}-progress`);
            const status = document.getElementById(`chapter${i}-status`);
            
            if (!card || !progress || !status) continue;
            
            const chapterProgress = this.progress[`chapter${i}`];
            progress.textContent = `${chapterProgress}/25`;
            
            if (chapterProgress === 25) {
                card.classList.add('completed');
                card.classList.remove('locked');
                status.textContent = 'Tamamlandı';
            } else if (i === 1 || this.progress[`chapter${i-1}`] === 25) {
                card.classList.remove('locked');
                status.textContent = chapterProgress > 0 ? 'Devam Et' : 'Başla';
            } else {
                card.classList.add('locked');
                status.textContent = 'Kilitli';
            }
        }
    }

    setupEventListeners() {
        // Reset button
        const resetBtn = document.getElementById('reset-btn');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => this.confirmReset());
        }

        // Drag and drop setup
        this.setupDragDrop();
        this.setupOrdering();
    }

    confirmReset() {
        if (confirm('Kursu yeniden başlatmak istediğinizden emin misiniz? Tüm ilerlemeniz silinecek.')) {
            this.resetCourse();
        }
    }

    resetCourse() {
        // Clear all progress
        this.progress = {
            chapter1: 0,
            chapter2: 0,
            chapter3: 0,
            chapter4: 0,
            total: 0
        };
        
        // Clear localStorage
        try {
            localStorage.removeItem('javascript-course-progress');
        } catch (error) {
            console.log('localStorage temizleme hatası');
        }
        
        // Reset UI
        this.initializeUI();
        this.backToChapters();
        
        alert('Kurs başarıyla sıfırlandı! Yeniden başlayabilirsiniz.');
    }

    startChapter(chapterNum) {
        const card = document.querySelector(`[data-chapter="${chapterNum}"]`);
        if (card && card.classList.contains('locked')) {
            alert('Bu bölümü açmak için önceki bölümü tamamlamalısınız!');
            return;
        }

        this.currentChapter = chapterNum;
        this.currentQuestion = this.progress[`chapter${chapterNum}`];
        
        const chapterData = javascriptCourseData[`chapter${chapterNum}`];
        const quizTitle = document.getElementById('quiz-title');
        if (quizTitle) quizTitle.textContent = chapterData.title;
        
        this.showContainer('quiz-container');
        this.loadQuestion();
    }

    backToChapters() {
        this.showContainer('chapters-container');
    }

    showContainer(containerId) {
        const containers = ['chapters-container', 'quiz-container', 'completion-container'];
        containers.forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.style.display = id === containerId ? 'block' : 'none';
            }
        });
    }

    loadQuestion() {
        const chapterData = javascriptCourseData[`chapter${this.currentChapter}`];
        
        // Check if chapter is completed
        if (this.currentQuestion >= 25) {
            this.completeChapter();
            return;
        }
        
        const question = chapterData.questions[this.currentQuestion];
        
        // Update question display
        const questionCounter = document.getElementById('question-counter');
        const questionText = document.getElementById('question-text');
        const questionType = document.getElementById('question-type');
        
        if (questionCounter) questionCounter.textContent = `${this.currentQuestion + 1}/25`;
        if (questionText) questionText.textContent = question.question;
        if (questionType) questionType.textContent = this.getQuestionTypeText(chapterData.type);
        
        // Hide all answer containers
        document.querySelectorAll('.answer-container').forEach(container => {
            container.style.display = 'none';
        });
        
        // Hide feedback
        const feedbackContainer = document.getElementById('feedback-container');
        if (feedbackContainer) feedbackContainer.style.display = 'none';
        
        // Show appropriate answer container based on question type
        this.showAnswerContainer(chapterData.type, question);
    }

    completeChapter() {
        this.updateProgress();
        
        if (this.progress.total === 100) {
            this.showCourseCompletion();
        } else {
            alert(`Bölüm ${this.currentChapter} tamamlandı! Bir sonraki bölüme geçebilirsiniz.`);
            this.backToChapters();
        }
    }

    showCourseCompletion() {
        this.showContainer('completion-container');
        
        // Add celebration animation
        setTimeout(() => {
            const celebration = document.querySelector('.celebration');
            if (celebration) {
                celebration.style.animation = 'bounce 2s infinite';
            }
        }, 500);
    }

    getQuestionTypeText(type) {
        const types = {
            'true-false': 'Doğru/Yanlış',
            'drag-drop': 'Sürükle & Bırak',
            'multiple-choice': 'Çoktan Seçmeli',
            'ordering': 'Sıralama'
        };
        return types[type] || type;
    }

    showAnswerContainer(type, question) {
        switch(type) {
            case 'true-false':
                this.setupTrueFalse();
                break;
            case 'drag-drop':
                this.setupDragDropQuestion(question);
                break;
            case 'multiple-choice':
                this.setupMultipleChoice(question);
                break;
            case 'ordering':
                this.setupOrderingQuestion(question);
                break;
        }
    }

    setupTrueFalse() {
        const container = document.getElementById('true-false-container');
        if (container) {
            container.style.display = 'block';
            
            // Reset button states
            container.querySelectorAll('.answer-btn').forEach(btn => {
                btn.classList.remove('correct', 'incorrect');
                btn.disabled = false;
            });
        }
    }

    setupMultipleChoice(question) {
        const container = document.getElementById('multiple-choice-container');
        const choicesList = document.getElementById('choices-list');
        
        if (container && choicesList) {
            container.style.display = 'block';
            choicesList.innerHTML = '';
            
            question.choices.forEach((choice, index) => {
                const button = document.createElement('button');
                button.className = 'answer-btn btn btn-outline-primary w-100 mb-2';
                button.innerHTML = `<strong>${String.fromCharCode(65 + index)})</strong> ${choice}`;
                button.onclick = () => this.selectMultipleChoice(index);
                choicesList.appendChild(button);
            });
        }
    }

    setupDragDropQuestion(question) {
        const container = document.getElementById('drag-drop-container');
        const codeBlocksList = document.getElementById('code-blocks-list');
        const dropZone = document.getElementById('drop-zone');
        const checkBtn = document.getElementById('check-drag-drop');
        
        if (!container || !codeBlocksList || !dropZone) return;
        
        container.style.display = 'block';
        codeBlocksList.innerHTML = '';
        dropZone.innerHTML = '<i class="fas fa-code" style="font-size: 2rem; color: var(--javascript-primary); margin-bottom: 1rem;"></i><p style="color: var(--text-secondary); margin: 0;">Kod bloklarını doğru sıraya sürükleyin</p>';
        
        // Shuffle blocks
        const shuffledBlocks = [...question.blocks].sort(() => Math.random() - 0.5);
        
        shuffledBlocks.forEach((block, index) => {
            const blockElement = document.createElement('div');
            blockElement.className = 'code-block';
            blockElement.textContent = block;
            blockElement.draggable = true;
            blockElement.dataset.originalIndex = question.blocks.indexOf(block);
            blockElement.dataset.blockIndex = index;
            
            this.setupDragEvents(blockElement);
            codeBlocksList.appendChild(blockElement);
        });
        
        if (checkBtn) checkBtn.disabled = true;
    }

    setupOrderingQuestion(question) {
        const container = document.getElementById('ordering-container');
        const orderingItems = document.getElementById('ordering-items');
        
        if (!container || !orderingItems) return;
        
        container.style.display = 'block';
        orderingItems.innerHTML = '';
        
        // Shuffle items
        const shuffledItems = [...question.items].sort(() => Math.random() - 0.5);
        
        shuffledItems.forEach((item, index) => {
            const itemElement = document.createElement('div');
            itemElement.className = 'ordering-item';
            itemElement.textContent = item;
            itemElement.draggable = true;
            itemElement.dataset.originalIndex = question.items.indexOf(item);
            itemElement.dataset.itemIndex = index;
            
            this.setupOrderingDragEvents(itemElement);
            orderingItems.appendChild(itemElement);
        });
    }

    selectAnswer(answer) {
        const chapterData = javascriptCourseData[`chapter${this.currentChapter}`];
        const question = chapterData.questions[this.currentQuestion];
        const isCorrect = answer === question.answer;
        
        // Update button styles
        const container = document.getElementById('true-false-container');
        if (container) {
            container.querySelectorAll('.answer-btn').forEach(btn => {
                btn.disabled = true;
                if ((btn.textContent.includes('Doğru') && answer === true) || 
                    (btn.textContent.includes('Yanlış') && answer === false)) {
                    btn.classList.add(isCorrect ? 'correct' : 'incorrect');
                }
            });
        }
        
        this.showFeedback(isCorrect, question.explanation);
    }

    selectMultipleChoice(selectedIndex) {
        const chapterData = javascriptCourseData[`chapter${this.currentChapter}`];
        const question = chapterData.questions[this.currentQuestion];
        const isCorrect = selectedIndex === question.correct;
        
        // Update button styles
        const choicesList = document.getElementById('choices-list');
        if (choicesList) {
            choicesList.querySelectorAll('.answer-btn').forEach((btn, index) => {
                btn.disabled = true;
                if (index === question.correct) {
                    btn.classList.add('correct');
                } else if (index === selectedIndex && !isCorrect) {
                    btn.classList.add('incorrect');
                }
            });
        }
        
        this.showFeedback(isCorrect, question.explanation);
    }

    checkDragDrop() {
        const dropZone = document.getElementById('drop-zone');
        if (!dropZone) return;
        
        const droppedBlocks = Array.from(dropZone.children).filter(child => 
            child.classList.contains('code-block')
        );
        
        const chapterData = javascriptCourseData[`chapter${this.currentChapter}`];
        const question = chapterData.questions[this.currentQuestion];
        
        const userOrder = droppedBlocks.map(block => 
            parseInt(block.dataset.originalIndex)
        );
        
        const isCorrect = JSON.stringify(userOrder) === JSON.stringify(question.correctOrder);
        
        this.showFeedback(isCorrect, question.explanation, question.blocks, question.correctOrder);
    }

    checkOrdering() {
        const orderingItems = document.getElementById('ordering-items');
        if (!orderingItems) return;
        
        const items = Array.from(orderingItems.children);
        
        const chapterData = javascriptCourseData[`chapter${this.currentChapter}`];
        const question = chapterData.questions[this.currentQuestion];
        
        const userOrder = items.map(item => 
            parseInt(item.dataset.originalIndex)
        );
        
        const isCorrect = JSON.stringify(userOrder) === JSON.stringify(question.correctOrder);
        
        this.showFeedback(isCorrect, question.explanation, question.items, question.correctOrder);
    }

    setupDragEvents(element) {
        element.addEventListener('dragstart', (e) => {
            element.classList.add('dragging');
            e.dataTransfer.setData('text/plain', element.dataset.originalIndex);
        });
        
        element.addEventListener('dragend', () => {
            element.classList.remove('dragging');
        });
    }

    setupOrderingDragEvents(element) {
        element.addEventListener('dragstart', (e) => {
            element.classList.add('dragging');
            e.dataTransfer.setData('text/plain', element.dataset.originalIndex);
            e.dataTransfer.effectAllowed = 'move';
        });
        
        element.addEventListener('dragend', () => {
            element.classList.remove('dragging');
        });
        
        element.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
        });
        
        element.addEventListener('drop', (e) => {
            e.preventDefault();
            const draggedIndex = e.dataTransfer.getData('text/plain');
            const draggedElement = document.querySelector(`[data-original-index="${draggedIndex}"]`);
            const targetElement = e.target.closest('.ordering-item');
            
            if (draggedElement && targetElement && draggedElement !== targetElement) {
                const container = targetElement.parentNode;
                const targetIndex = Array.from(container.children).indexOf(targetElement);
                const draggedCurrentIndex = Array.from(container.children).indexOf(draggedElement);
                
                if (draggedCurrentIndex < targetIndex) {
                    container.insertBefore(draggedElement, targetElement.nextSibling);
                } else {
                    container.insertBefore(draggedElement, targetElement);
                }
            }
        });
    }

    setupDragDrop() {
        document.addEventListener('dragover', (e) => {
            const dropZone = e.target.closest('#drop-zone');
            if (dropZone) {
                e.preventDefault();
                dropZone.classList.add('drag-over');
            }
        });
        
        document.addEventListener('dragleave', (e) => {
            const dropZone = e.target.closest('#drop-zone');
            if (dropZone) {
                dropZone.classList.remove('drag-over');
            }
        });
        
        document.addEventListener('drop', (e) => {
            const dropZone = e.target.closest('#drop-zone');
            if (dropZone) {
                e.preventDefault();
                dropZone.classList.remove('drag-over');
                
                const draggedIndex = e.dataTransfer.getData('text/plain');
                const draggedElement = document.querySelector(`[data-original-index="${draggedIndex}"]`);
                
                if (draggedElement) {
                    dropZone.appendChild(draggedElement);
                    const checkBtn = document.getElementById('check-drag-drop');
                    if (checkBtn) checkBtn.disabled = false;
                }
            }
        });
    }

    setupOrdering() {
        // Ordering setup is handled in setupOrderingDragEvents
    }

    showFeedback(isCorrect, explanation, blocks = null, correctOrder = null) {
        const feedbackContainer = document.getElementById('feedback-container');
        const feedbackIcon = document.getElementById('feedback-icon');
        const feedbackTitle = document.getElementById('feedback-title');
        const feedbackText = document.getElementById('feedback-text');
        const correctAnswerDisplay = document.getElementById('correct-answer-display');
        
        if (!feedbackContainer) return;
        
        // Update icon and title
        if (isCorrect) {
            if (feedbackIcon) {
                feedbackIcon.innerHTML = '<i class="fas fa-check"></i>';
                feedbackIcon.className = 'feedback-icon correct';
            }
            if (feedbackTitle) {
                feedbackTitle.textContent = 'Doğru!';
                feedbackTitle.style.color = 'var(--success-color)';
            }
        } else {
            if (feedbackIcon) {
                feedbackIcon.innerHTML = '<i class="fas fa-times"></i>';
                feedbackIcon.className = 'feedback-icon incorrect';
            }
            if (feedbackTitle) {
                feedbackTitle.textContent = 'Yanlış!';
                feedbackTitle.style.color = 'var(--danger-color)';
            }
        }
        
        if (feedbackText) feedbackText.textContent = explanation;
        
        // Show correct answer for drag & drop and ordering questions
        if (blocks && correctOrder && correctAnswerDisplay) {
            correctAnswerDisplay.style.display = 'block';
            const correctCodeSequence = document.getElementById('correct-code-sequence');
            if (correctCodeSequence) {
                correctCodeSequence.innerHTML = '';
                
                correctOrder.forEach((index) => {
                    const codeBlock = document.createElement('div');
                    codeBlock.className = 'correct-code-block';
                    codeBlock.textContent = blocks[index];
                    correctCodeSequence.appendChild(codeBlock);
                });
            }
        } else if (correctAnswerDisplay) {
            correctAnswerDisplay.style.display = 'none';
        }
        
        feedbackContainer.style.display = 'block';
        this.saveProgress();
    }

    nextQuestion() {
        this.currentQuestion++;
        this.updateProgress();
        this.loadQuestion();
    }

    updateProgress() {
        this.progress[`chapter${this.currentChapter}`] = this.currentQuestion;
        this.progress.total = this.progress.chapter1 + this.progress.chapter2 + this.progress.chapter3 + this.progress.chapter4;
        this.updateProgressBar();
        this.updateChapterCards();
        this.saveProgress();
    }
}

// Global functions for HTML onclick events
function startChapter(chapterNum) {
    if (window.javascriptCourse) {
        window.javascriptCourse.startChapter(chapterNum);
    }
}

function selectAnswer(answer) {
    if (window.javascriptCourse) {
        window.javascriptCourse.selectAnswer(answer);
    }
}

function selectMultipleChoice(index) {
    if (window.javascriptCourse) {
        window.javascriptCourse.selectMultipleChoice(index);
    }
}

function checkDragDrop() {
    if (window.javascriptCourse) {
        window.javascriptCourse.checkDragDrop();
    }
}

function checkOrdering() {
    if (window.javascriptCourse) {
        window.javascriptCourse.checkOrdering();
    }
}

function nextQuestion() {
    if (window.javascriptCourse) {
        window.javascriptCourse.nextQuestion();
    }
}

function backToChapters() {
    if (window.javascriptCourse) {
        window.javascriptCourse.backToChapters();
    }
}

function resetCourse() {
    if (window.javascriptCourse) {
        window.javascriptCourse.confirmReset();
    }
}

// Initialize course when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.javascriptCourse = new javascriptCourse();
    console.log('javascript İnteraktif Kursu Yüklendi! 🐍');
    console.log('100 soru ile javascript ustası olun!');
});