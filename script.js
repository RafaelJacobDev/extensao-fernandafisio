document.addEventListener('DOMContentLoaded', () => {
    // Seleciona os elementos do DOM
    const addEventBtn = document.getElementById('addEventBtn');
    const modalOverlay = document.getElementById('modalOverlay');
    const cancelBtn = document.getElementById('cancelBtn');
    const scheduleForm = document.getElementById('scheduleForm');
    const meetingsList = document.getElementById('meetingsList');

    // Função para mostrar o modal
    const showModal = () => {
        modalOverlay.classList.add('show');
    };

    // Função para esconder o modal
    const hideModal = () => {
        modalOverlay.classList.remove('show');
    };

    // Adiciona evento de clique para abrir o modal
    addEventBtn.addEventListener('click', showModal);

    // Adiciona evento de clique para fechar o modal no botão "Cancelar"
    cancelBtn.addEventListener('click', hideModal);

    // Adiciona evento de clique para fechar o modal se clicar fora do conteúdo
    modalOverlay.addEventListener('click', (event) => {
        if (event.target === modalOverlay) {
            hideModal();
        }
    });

    // Adiciona evento de envio do formulário
    scheduleForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Impede o recarregamento da página

        // Pega os valores dos campos do formulário
        const name = document.getElementById('name').value;
        const location = document.getElementById('location').value;
        const date = new Date(document.getElementById('date').value);
        const time = document.getElementById('time').value;

        // Formata a data e a hora para exibição
        const formattedDate = date.toLocaleDateString('pt-BR', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
            timeZone: 'UTC', // Usa UTC para evitar problemas de fuso horário
        });

        const formattedDateTime = `${formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1)} às ${time}`;

        // Cria o novo item de reunião
        const newMeeting = document.createElement('li');
        newMeeting.classList.add('meeting-item');
        newMeeting.innerHTML = `
            <img src="https://randomuser.me/api/portraits/lego/1.jpg" alt="${name}">
            <div class="meeting-details">
                <p class="person-name">${name}</p>
                <div class="info">
                    <i class="ph-fill ph-calendar-blank"></i>
                    <span>${formattedDateTime}</span>
                </div>
            </div>
            <div class="location">
                <i class="ph-fill ph-map-pin"></i>
                <span>${location}</span>
            </div>
            <button class="more-options"><i class="ph ph-dots-three"></i></button>
        `;

        // Adiciona a nova reunião à lista
        meetingsList.appendChild(newMeeting);

        // Limpa o formulário e fecha o modal
        scheduleForm.reset();
        hideModal();
    });
});