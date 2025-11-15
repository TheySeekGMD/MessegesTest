self.addEventListener('install', event => {
    console.log('Service Worker установлен.');
    self.skipWaiting(); // чтобы сразу активировать
});

self.addEventListener('activate', event => {
    console.log('Service Worker активирован.');
    return self.clients.claim();
});

self.addEventListener('message', event => {
    if (event.data && event.data.type === 'HELLO_WORLD') {
        self.registration.showNotification("Hello World!", {
            body: "Это серверное push-уведомление.",
            icon: "https://cdn-icons-png.flaticon.com/512/1250/1250615.png"
        });
    }
});