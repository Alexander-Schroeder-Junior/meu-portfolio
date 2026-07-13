window.addEventListener('DOMContentLoaded', () => {

    // CRIAR BOTÃO FLUTUANTE DO WHATSAPP
    const btnWhats = document.createElement('a');
    btnWhats.href = 'https://wa.me'; 
    btnWhats.target = '_blank';
    btnWhats.innerHTML = '<span style="font-size:24px;">💬</span>';

    Object.assign(btnWhats.style, {
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        backgroundColor: '#25d366',
        color: 'white',
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
        cursor: 'pointer',
        zIndex: '10000',
        textDecoration: 'none',
        transition: 'transform 0.3s'
    });

    // Efeito de aumentar levemente ao passar o mouse por cima
    btnWhats.addEventListener('mouseover', () => btnWhats.style.transform = 'scale(1.1)');
    btnWhats.addEventListener('mouseout', () => btnWhats.style.transform = 'scale(1)');

    document.body.appendChild(btnWhats);
});
