const messages = [
    { sender: 'technician', type: 'text', content: 'Halo! Saya Ahmad, teknisi yang akan menangani AC Anda hari ini. Saya sedang dalam perjalanan ke lokasi Anda.', timestamp: '10:15', status: 'read' },
    { sender: 'user', type: 'text', content: 'Halo pak, baik. Kira-kira berapa lama lagi sampai?', timestamp: '10:16', status: 'read' },
    { sender: 'technician', type: 'text', content: 'Sekitar 15 menit lagi pak. Btw, boleh saya minta foto kondisi AC nya sekarang?', timestamp: '10:17', status: 'read' },
    { sender: 'user', type: 'image', content: 'https://via.placeholder.com/300x200/cccccc/666666?text=AC+Rusak', caption: 'Ini pak kondisi AC nya, tidak dingin dan bunyi aneh', timestamp: '10:20', status: 'read' },
    { sender: 'technician', type: 'text', content: 'Baik pak, saya lihat sepertinya perlu pembersihan evaporator dan pengecekan freon. Nanti saya bawa peralatan lengkap.', timestamp: '10:22', status: 'read' },
    { sender: 'system', type: 'status', content: 'Teknisi sedang menuju lokasi Anda', timestamp: '10:25', icon: '🚗' },
    { sender: 'user', type: 'text', content: 'Baik pak, saya tunggu. Terima kasih', timestamp: '10:26', status: 'delivered' }
];

const chatArea = document.getElementById('chatArea');
const input = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendButton');

function renderMessages() {
    chatArea.innerHTML = '';
    messages.forEach(msg => {
    const wrapper = document.createElement('div');
    wrapper.className = `flex ${msg.sender === 'user' ? 'justify-end' : msg.sender === 'system' ? 'justify-center' : 'justify-start'}`;

    let html = '';
    if (msg.sender === 'system') {
        html = `<div class="bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm max-w-xs text-center">
        <span class="mr-2">${msg.icon}</span>${msg.content}
        <div class="text-xs text-gray-500 mt-1">${msg.timestamp}</div>
        </div>`;
    } else {
        const isUser = msg.sender === 'user';
        const bubbleClass = isUser ? 'bg-gradient-to-r from-blue-500 to-blue-500 text-white' : 'bg-white border border-gray-200 text-gray-800';
        html = `<div class="max-w-xs">
        <div class="${bubbleClass} p-3 rounded-2xl ${isUser ? 'rounded-br-md' : 'rounded-bl-md'}">
            ${msg.type === 'text' ? `<p class="text-sm">${msg.content}</p>` : `<img src="${msg.content}" class="rounded-lg" /><p class="text-sm mt-1">${msg.caption || ''}</p>`}
        </div>
        <div class="text-xs text-gray-500 mt-1 text-${isUser ? 'right' : 'left'}">${msg.timestamp}</div>
        </div>`;
    }

    wrapper.innerHTML = html;
    chatArea.appendChild(wrapper);
    });
    chatArea.scrollTop = chatArea.scrollHeight;
}

sendBtn.addEventListener('click', () => {
    const text = input.value.trim();
    if (text) {
    const now = new Date();
    messages.push({
        sender: 'user',
        type: 'text',
        content: text,
        timestamp: now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0'),
        status: 'sent'
    });
    input.value = '';
    renderMessages();

    setTimeout(() => {
        messages.push({
        sender: 'technician',
        type: 'text',
        content: 'Baik pak, saya catat. Sampai jumpa!',
        timestamp: now.getHours().toString().padStart(2, '0') + ':' + (now.getMinutes() + 1).toString().padStart(2, '0'),
        status: 'read'
        });
        renderMessages();
    }, 1500);
    }
});

window.onload = renderMessages;