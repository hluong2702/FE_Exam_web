document.addEventListener('DOMContentLoaded', () => {
    let editIndex = null;
    let currentPage = 1;
    const examsPerPage = 5;
    let searchTerm = '';

    loadExams();

    const statusFilter = document.querySelector('.filters select:nth-child(2)');
    statusFilter.addEventListener('change', () => {
        const selectedStatus = statusFilter.value;
        currentPage = 1;
        loadExams(selectedStatus === 'Trạng thái' ? null : selectedStatus, searchTerm);
    });

    // Tìm kiếm
    const searchInput = document.querySelector('.search-bar');
    searchInput.addEventListener('input', () => {
        searchTerm = searchInput.value.trim().toLowerCase();
        currentPage = 1;
        const selectedStatus = statusFilter.value;
        loadExams(selectedStatus === 'Trạng thái' ? null : selectedStatus, searchTerm);
    });

    // Thêm kỳ thi
    window.openAddExamModal = function() {
        document.getElementById('addExamModal').style.display = 'flex';
        document.getElementById('examNameError').style.display = 'none';
        document.getElementById('examDateError').style.display = 'none';
        document.getElementById('examEndDateError').style.display = 'none';
        document.getElementById('examDurationError').style.display = 'none';
        document.getElementById('examStatusError').style.display = 'none';
        editIndex = null;
        document.querySelector('#addExamModal .modal-content h2').textContent = 'Thêm kỳ thi mới';
        document.getElementById('submitExamBtn').textContent = 'Thêm';
    }

    // Đóng modal thêm kỳ thi
    window.closeAddExamModal = function() {
        document.getElementById('addExamModal').style.display = 'none';
        document.getElementById('examName').value = '';
        document.getElementById('examDate').value = '';
        document.getElementById('examEndDate').value = '';
        document.getElementById('examDuration').value = '';
        document.getElementById('examStatus').value = '';
        document.getElementById('examNameError').style.display = 'none';
        document.getElementById('examDateError').style.display = 'none';
        document.getElementById('examEndDateError').style.display = 'none';
        document.getElementById('examDurationError').style.display = 'none';
        document.getElementById('examStatusError').style.display = 'none';
    }

    // Xóa kỳ thi với SweetAlert
    window.deleteExam = function(originalIndex) {
        const exams = JSON.parse(localStorage.getItem('exams')) || [];
        const exam = exams[originalIndex];
        
        Swal.fire({
            title: 'Xác nhận xóa',
            text: `Bạn có chắc chắn muốn xóa kỳ thi "${exam.name}"?`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Xóa',
            cancelButtonText: 'Hủy'
        }).then((result) => {
            if (result.isConfirmed) {
                exams.splice(originalIndex, 1);
                localStorage.setItem('exams', JSON.stringify(exams));
                currentPage = 1;
                loadExams();
                Swal.fire(
                    'Đã xóa!',
                    'Kỳ thi đã được xóa thành công.',
                    'success'
                );
            }
        });
    }

    function generateRandomId() {
        return Math.floor(Math.random() * 100000);
    }

    window.submitExam = function() {
        const examName = document.getElementById('examName').value.trim();
        const examDate = document.getElementById('examDate').value;
        const examEndDate = document.getElementById('examEndDate').value;
        const examDuration = document.getElementById('examDuration').value;
        const examStatus = document.getElementById('examStatus').value;

        const examNameError = document.getElementById('examNameError');
        const examDateError = document.getElementById('examDateError');
        const examEndDateError = document.getElementById('examEndDateError');
        const examDurationError = document.getElementById('examDurationError');
        const examStatusError = document.getElementById('examStatusError');

        examNameError.style.display = 'none';
        examDateError.style.display = 'none';
        examEndDateError.style.display = 'none';
        examDurationError.style.display = 'none';
        examStatusError.style.display = 'none';

        let hasError = false;

        if (!examName) {
            examNameError.textContent = 'Vui lòng nhập tên kỳ thi!';
            examNameError.style.display = 'block';
            hasError = true;
        }
        if (!examDate) {
            examDateError.textContent = 'Vui lòng nhập ngày giờ thi!';
            examDateError.style.display = 'block';
            hasError = true;
        }
        if (!examEndDate) {
            examEndDateError.textContent = 'Vui lòng nhập ngày giờ kết thúc!';
            examEndDateError.style.display = 'block';
            hasError = true;
        }
        if (examDate && examEndDate && new Date(examEndDate) <= new Date(examDate)) {
            examEndDateError.textContent = 'Ngày giờ kết thúc phải sau ngày giờ bắt đầu!';
            examEndDateError.style.display = 'block';
            hasError = true;
        }
        if (!examDuration || examDuration <= 0) {
            examDurationError.textContent = 'Thời gian thi phải lớn hơn 0 phút!';
            examDurationError.style.display = 'block';
            hasError = true;
        }
        if (!examStatus) {
            examStatusError.textContent = 'Vui lòng chọn trạng thái hợp lệ!';
            examStatusError.style.display = 'block';
            hasError = true;
        }
        
        if (hasError) {
            return;
        }

        let newId;
        const exams = JSON.parse(localStorage.getItem('exams')) || [];
        do {
            newId = generateRandomId();
        } while (exams.some(exam => exam.id === newId));

        const newExam = {
            id: newId,
            name: examName,
            date: new Date(examDate).toISOString(),
            endDate: new Date(examEndDate).toISOString(),
            duration: parseInt(examDuration),
            status: examStatus,
            question: []
        };

        let examsList = JSON.parse(localStorage.getItem('exams')) || [];

        if (editIndex !== null) {
            examsList[editIndex] = { ...examsList[editIndex], ...newExam, question: examsList[editIndex].question };
        } else {
            examsList.push(newExam);
        }

        localStorage.setItem('exams', JSON.stringify(examsList));

        loadExams();

       
        if (editIndex !== null) {
            Swal.fire({
                title: 'Sửa thành công!',
                text: 'Kỳ thi đã được cập nhật thành công.',
                icon: 'success',
                confirmButtonText: 'OK'
            }).then(() => {
                closeAddExamModal();
            });
        } else {
            Swal.fire({
                title: 'Thêm thành công!',
                text: 'Kỳ thi đã được thêm thành công.',
                icon: 'success',
                confirmButtonText: 'OK'
            }).then(() => {
                closeAddExamModal();
            });
        }
    }

    // Hàm định dạng ngày giờ cho datetime-local (chuyển từ ISO sang YYYY-MM-DDThh:mm ở múi giờ local)
    function formatDateForInput(isoDate) {
        if (!isoDate) return '';
        const date = new Date(isoDate);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${year}-${month}-${day}T${hours}:${minutes}`;
    }

    // Chỉnh sửa kỳ thi
    window.editExam = function(originalIndex) {
        const exams = JSON.parse(localStorage.getItem('exams')) || [];
        const exam = exams[originalIndex];

        document.getElementById('examName').value = exam.name;
        document.getElementById('examDate').value = formatDateForInput(exam.date);
        document.getElementById('examEndDate').value = formatDateForInput(exam.endDate);
        document.getElementById('examDuration').value = exam.duration || '';
        document.getElementById('examStatus').value = exam.status;

        document.querySelector('#addExamModal .modal-content h2').textContent = 'Chỉnh sửa kỳ thi';

        document.getElementById('submitExamBtn').textContent = 'Lưu';

        editIndex = originalIndex;

        document.getElementById('addExamModal').style.display = 'flex';
    }

    // Chuyển đến trang cụ thể
    window.goToPage = function(page) {
        currentPage = page;
        const selectedStatus = statusFilter.value;
        loadExams(selectedStatus === 'Trạng thái' ? null : selectedStatus, searchTerm);
    }

    // Chuyển đến trang trước
    window.previousPage = function() {
        if (currentPage > 1) {
            currentPage--;
            const selectedStatus = statusFilter.value;
            loadExams(selectedStatus === 'Trạng thái' ? null : selectedStatus, searchTerm);
        }
    }

    // Chuyển đến trang sau
    window.nextPage = function(totalPages) {
        if (currentPage < totalPages) {
            currentPage++;
            const selectedStatus = statusFilter.value;
            loadExams(selectedStatus === 'Trạng thái' ? null : selectedStatus, searchTerm);
        }
    }

    function loadExams(statusFilter = null, searchTerm = '') {
    const exams = JSON.parse(localStorage.getItem('exams')) || [];
    const tbody = document.querySelector('.students-table tbody');
    const paginationContainer = document.getElementById('paginationButtons');
    
    tbody.innerHTML = '';

    let filteredExams = exams;
    if (statusFilter) {
        filteredExams = filteredExams.filter(exam => exam.status === statusFilter);
    }
    if (searchTerm) {
        filteredExams = filteredExams.filter(exam => 
            exam.name.toLowerCase().includes(searchTerm) ||
            exam.id.toString().includes(searchTerm)
        );
    }

    // Phân trang
    const totalExams = filteredExams.length;
    const totalPages = Math.ceil(totalExams / examsPerPage);
    const startIndex = (currentPage - 1) * examsPerPage;
    const endIndex = startIndex + examsPerPage;
    const paginatedExams = filteredExams.slice(startIndex, endIndex);

    // Kiểm tra nếu không có kết quả
    if (paginatedExams.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td colspan="8" style="text-align: center; padding: 20px;">Không có kết quả</td>
        `;
        tbody.appendChild(row);
    } else {
        paginatedExams.forEach((exam, index) => {
            const originalIndex = exams.findIndex(e => e.id === exam.id && e.name === exam.name && e.date === exam.date && e.endDate === exam.endDate && e.status === exam.status);
            
            const row = document.createElement('tr');
            
            let statusClass;
            switch(exam.status) {
                case 'Bắt đầu':
                    statusClass = 'success';
                    break;
                case 'Đang diễn ra':
                    statusClass = 'active';
                    break;
                case 'Kết thúc':
                    statusClass = 'on-leave';
                    break;
            }

            row.innerHTML = `
                <td>${startIndex + index + 1}</td>
                <td>${exam.id}</td>
                <td>${exam.name}</td>
                <td>${formatDate(exam.date)}</td>
                <td>${exam.endDate ? formatDate(exam.endDate) : 'Chưa đặt'}</td>
                <td>${exam.duration || 'Chưa đặt'}</td>
                <td><span class="status ${statusClass}">${exam.status}</span></td>
                <td>
                    <img height="14px" src="../../assets/icons/edit.png" alt="Chỉnh sửa" onclick="editExam(${originalIndex})" style="cursor: pointer;">
                    <img height="14px" width="12.25px" src="../../assets/icons/delete.png" alt="Xóa" onclick="deleteExam(${originalIndex})" style="cursor: pointer;">
                </td>
            `;
            
            tbody.appendChild(row);
        });
    }

    renderPagination(totalPages, paginationContainer);
}

    // Render nút phân trang
    function renderPagination(totalPages, paginationContainer) {
        paginationContainer.innerHTML = '';

        // Nút Previous
        const prevButton = document.createElement('button');
        prevButton.textContent = 'Previous';
        prevButton.disabled = currentPage === 1;
        prevButton.onclick = () => previousPage();
        paginationContainer.appendChild(prevButton);

        // Nút số trang
        for (let i = 1; i <= totalPages; i++) {
            const pageButton = document.createElement('button');
            pageButton.textContent = i;
            pageButton.className = i === currentPage ? 'active' : '';
            pageButton.onclick = () => goToPage(i);
            paginationContainer.appendChild(pageButton);
        }

        // Nút Next
        const nextButton = document.createElement('button');
        nextButton.textContent = 'Next';
        nextButton.disabled = currentPage === totalPages;
        nextButton.onclick = () => nextPage(totalPages);
        paginationContainer.appendChild(nextButton);
    }

    // Hàm định dạng ngày giờ (chuyển từ ISO sang DD/MM/YYYY HH:mm)
    function formatDate(dateString) {
        if (!dateString) return 'Chưa đặt';
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${day}/${month}/${year} ${hours}:${minutes}`;
    }
});