// main.js mounts the game synchronously. Keep the controls outside Vue's roots
// so the game can redraw resources and move the queues between columns.
const resources = document.getElementById('resources');
const log = document.getElementById('msgQueue');
const messages = document.getElementById('msgQueueLog');
const tabs = document.querySelector('#mainTabs > nav');

function panelButton(panel, label, expanded) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'mobile-toggle';
    button.textContent = label;
    button.setAttribute('aria-controls', panel.id);
    button.setAttribute('aria-expanded', String(expanded));
    button.addEventListener('click', () => {
        expanded = !expanded;
        button.setAttribute('aria-expanded', String(expanded));
    });
    return button;
}

if (resources && log && messages && tabs) {
    const resourceButton = panelButton(resources, resources.querySelector('h2').textContent, true);
    const logButton = panelButton(log, log.querySelector(':scope > h2:last-of-type').textContent, false);
    const preview = document.createElement('span');
    preview.setAttribute('aria-hidden', 'true');
    logButton.append(preview);

    // The game prepends new messages and replaces the list on filter changes.
    const updatePreview = () => {
        preview.textContent = messages.firstElementChild?.textContent || '';
    };
    const observer = new MutationObserver(updatePreview);
    const smallScreen = window.matchMedia('(max-width: 960px)');
    function updateLayout() {
        if (smallScreen.matches) {
            document.getElementById('race').after(resourceButton);
            document.getElementById('sideQueue').prepend(logButton);
            updatePreview();
            observer.observe(messages, { childList: true });
        } else {
            observer.disconnect();
            resourceButton.remove();
            logButton.remove();
        }
    }
    updateLayout();
    smallScreen.addEventListener('change', updateLayout);

    // A sticky tab can be selected far down Settings. Restore the game header.
    tabs.addEventListener('click', event => {
        if (smallScreen.matches && event.target.closest('[role="tab"]') && window.scrollY > 0) {
            window.scrollTo(0, 0);
        }
    });
}
