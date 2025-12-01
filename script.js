// 1. 필요한 요소들을 변수에 저장합니다.
const tshirtCard = document.getElementById('tshirt-product');
const tshirtModal = document.getElementById('tshirt-modal');

// ------------------------------------
// A. 티셔츠 (설명) 기능
// ------------------------------------

// ⭐ 클릭 영역을 media-container로 제한하여 정확한 클릭을 감지합니다.
tshirtCard.querySelector('.media-container').addEventListener('click', function(event) {
    // 상품 구매 버튼을 누른 것이 아니라면 모달을 엽니다.
    // (구매 버튼을 누르면 모달이 열리는 대신 구매 페이지로 이동하도록 가정)
    if (!event.target.closest('button')) {
        // 티셔츠 설명 모달을 표시
        tshirtModal.style.display = 'block';
    }
});


// ------------------------------------
// B. 공통 모달 닫기 기능 (티셔츠만 해당)
// ------------------------------------

// 모든 닫기 버튼에 이벤트 리스너 할당
document.querySelectorAll('.close-button').forEach(button => {
    button.addEventListener('click', function() {
        closeModal(button.closest('.modal-overlay'));
    });
});

// 모달 외부 영역 클릭 시 닫기
window.addEventListener('click', function(event) {
    if (event.target === tshirtModal) {
        closeModal(tshirtModal);
    }
});

// 모달 닫기 함수
function closeModal(modalElement) {
    modalElement.style.display = 'none';
    
    // 영상 모달은 없지만, 혹시 모를 오류 방지를 위해 명시
    if (modalElement.id === 'video-modal') {
        const videoWrapper = modalElement.querySelector('.video-wrapper');
        if (videoWrapper) {
            videoWrapper.innerHTML = '';
        }
    }
}