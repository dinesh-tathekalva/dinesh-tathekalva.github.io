const headerMenus = [...document.querySelectorAll('.header-menu')];

document.addEventListener('click', (event) => {
  for (const menu of headerMenus) {
    if (menu.open && !menu.contains(event.target)) {
      menu.open = false;
    }
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;

  const openMenu = headerMenus.find((menu) => menu.open);
  if (openMenu) {
    openMenu.open = false;
    openMenu.querySelector('summary').focus();
  }
});

const projects = [...document.querySelectorAll('#project-list > .project-card')];
const projectsPerPage = 3;
const pageCount = Math.ceil(projects.length / projectsPerPage);
const pageButtons = [];
const workHeading = document.querySelector('#work-title');
const pagination = document.querySelector('#work-pagination');
const pageStatus = document.querySelector('#work-page-status');
const pageControls = document.querySelector('#work-page-buttons');

function showWorkPage(page, moveFocus = false) {
  const start = (page - 1) * projectsPerPage;
  const end = Math.min(start + projectsPerPage, projects.length);

  projects.forEach((project, index) => {
    project.hidden = index < start || index >= end;
  });

  pageButtons.forEach((button, index) => {
    if (index + 1 === page) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });

  pageStatus.textContent = `${start + 1}–${end} of ${projects.length} projects`;

  if (moveFocus) {
    workHeading.focus({ preventScroll: true });
    workHeading.scrollIntoView({ block: 'start' });
  }
}

if (pageCount > 1) {
  for (let page = 1; page <= pageCount; page += 1) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = String(page);
    button.setAttribute('aria-label', `Page ${page}`);
    button.setAttribute('aria-controls', 'project-list');
    button.addEventListener('click', () => showWorkPage(page, true));
    pageButtons.push(button);
    pageControls.append(button);
  }

  pagination.hidden = false;
  showWorkPage(1);
}

const email = document.querySelector('#contact-email');
const copyButton = document.querySelector('#copy-email');
const copyStatus = document.querySelector('#copy-status');

if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      copyStatus.textContent = 'Email copied.';
    } catch {
      copyStatus.textContent = 'Select the email address above to copy it.';
    }
  });
}
