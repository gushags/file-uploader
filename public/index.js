// index.js

// make the selected folder active
const folderName = document.querySelectorAll('.folderName');
const folderArray = Array.from(folderName);
const fileInfo = document.querySelector('#file-info');
const fileTableBody = document.querySelector('#file-table-body');

folderName.forEach((folder) => {
  folder.addEventListener('click', async () => {
    // Remove highlight from all folders
    folderName.forEach((f) => f.classList.remove('focused'));
    folder.classList.add('focused');

    // Update breadcrumb display
    fileInfo.dataset.folderid = folder.dataset.folderid;
    const id = folderArray.indexOf(folder);
    displayFolderList(id);

    // Dynamically fetch files for this folder
    const folderId = folder.dataset.folderid;
    await loadFolderFiles(folderId);
  });
});

function displayFolderList(id) {
  const folderList = [];
  for (let i = 0; i < id + 1; i++) {
    folderList.push(folderArray[i].textContent.trim());
  }
  fileInfo.textContent = folderList.join(' > ');
  fileInfo.addEventListener('click', displayMenu);
}

const displayMenu = () => {
  console.log('This is the menu displaying');
};

// Default: auto-select the first folder
if (folderName.length > 0) folderName[0].click();

/**
 * Dynamically fetch and render the files in the clicked folder
 */
async function loadFolderFiles(folderId) {
  try {
    // Fetch files for this folder
    const response = await fetch(`/folder/${folderId}/files`);
    if (!response.ok) throw new Error('Failed to fetch folder files');
    const data = await response.json();

    // Expecting data = { files: [...], folderName: 'Example' }
    renderFiles(data.files);
  } catch (err) {
    console.error('Error loading folder files:', err);
    renderFiles([]); // fallback
  }
}

/**
 * Renders file list into the file table body dynamically
 */
function renderFiles(files) {
  if (!fileTableBody) return;

  fileTableBody.innerHTML = '';

  if (!files || files.length === 0) {
    fileTableBody.innerHTML = `
      <tr>
        <td colspan="4">There are no files in this folder.</td>
      </tr>
    `;
    return;
  }

  files.forEach((file) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${file.ogName}</td>
      <td>${file.ownerName || ''}</td>
      <td>${new Date(file.updatedAt || file.createdAt).toLocaleString()}</td>
      <td>${file.size} bytes</td>
    `;
    fileTableBody.appendChild(row);
  });
}
