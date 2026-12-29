let clickCount = 0;
let busy = false;

async function init() {
    const res = await fetch("./asset/misc/secret_text.json");
    const { messages, messages4MileStone } = await res.json();

    const name = document.querySelector('.clickable');
    if (!name) return;

    name.addEventListener('click', async () => {
        if (busy) return;

        clickCount += 1;
        let message = `${clickCount} clicks. ${messages4MileStone[clickCount]}`;
        if (messages4MileStone[clickCount] === undefined) message = messages[Math.floor(Math.random() * messages.length)];

        await showMessage(message);
    });
}

async function showMessage(message) {
    busy = true;
    let bar = document.getElementById('top-message');

    if (!bar) {
        bar = document.createElement('div');
        bar.setAttribute('id', 'top-message');
        document.body.appendChild(bar);
    }

    if (!bar || bar.style.opacity === '1') return;
    bar.textContent = message;
    
    const timeoutsec = bar.textContent.length * 40 + 500;

    await new Promise(resolve => {
        // fade in 
        bar.style.opacity = '1';
        // fade out after the timeout
        setTimeout(() => {
            bar.style.opacity = '0';
            resolve();
        }, timeoutsec);
    })

    // let animation finish
    await new Promise(r => setTimeout(r, 500));
    busy = false;
}

init();