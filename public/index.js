// index.js

// Select all folder elements and file info container
const folderName = document.querySelectorAll('.folderName');
const folderArray = Array.from(folderName);
const fileInfo = document.querySelector('#file-info');
const newModal = document.querySelector('#new-modal');
const fileTableBody = document.querySelector('#file-table-body');

// Modal elements
const newFolder = document.querySelector('#new-folder');
const deleteFolder = document.querySelector('#delete-folder');
const renameFolder = document.querySelector('#rename-folder');
const uploadFile = document.querySelector('#upload-file');
const newFolderModal = document.querySelector('#new-folder-modal');
const deleteFolderModal = document.querySelector('#delete-folder-modal');
const renameFolderModal = document.querySelector('#rename-folder-modal');
const uploadFileModal = document.querySelector('#upload-file-modal');
const newFolderForm = document.querySelector('#new-folder-form');
const renameFolderForm = document.querySelector('#rename-folder-form');
const uploadFileForm = document.querySelector('#upload-file-form');
const renameFolderInput = document.querySelector('#rename-folder-input');

// Build a map of folderId -> { name, parentId } for breadcrumb traversal
const folderMap = {};
folderArray.forEach((folder) => {
  folderMap[folder.dataset.folderid] = {
    name: folder.textContent.trim(),
    parentId: folder.dataset.parentid || null,
  };
});

/**
 * Build breadcrumb string by walking up parent IDs
 */
function buildBreadcrumb(folderId) {
  const path = [];
  let currentId = folderId;

  while (currentId) {
    const folder = folderMap[currentId];
    if (!folder) break;
    path.unshift(folder.name); // add to start
    currentId = folder.parentId || null;
  }

  return path.join(' > ');
}

/**
 * Renders file list into the table dynamically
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

/**
 * Fetch files for a folder dynamically
 */
async function loadFolderFiles(folderId) {
  try {
    const response = await fetch(`/folder/${folderId}/files`);
    if (!response.ok) throw new Error('Failed to fetch folder files');
    const data = await response.json();
    renderFiles(data.files);
  } catch (err) {
    console.error('Error loading folder files:', err);
    renderFiles([]);
  }
}

/**
 * Folder click handler
 */
folderName.forEach((folder) => {
  folder.addEventListener('click', async (e) => {
    // Highlight selected folder
    folderName.forEach((f) => f.classList.remove('focused'));
    folder.classList.add('focused');

    const folderId = folder.dataset.folderid;
    renameFolderInput.value = e.target.textContent.trim();

    // Update breadcrumb
    fileInfo.dataset.folderid = folderId;
    fileInfo.textContent = buildBreadcrumb(folderId) + ' > ';

    // Fetch and display files
    await loadFolderFiles(folderId);
  });
});

fileInfo.addEventListener('click', (e) => {
  const folderId = e.target.dataset.folderid;

  // change form action to use folderId
  newFolderForm.action = `/folder/${folderId}`;
  renameFolderForm.action = `/update/${folderId}`;
  uploadFileForm.action = `/upload/${folderId}`;

  // might be unnecessary
  newFolderModal.dataset.folderid = folderId;
  deleteFolderModal.dataset.folderid = folderId;
  renameFolderModal.dataset.folderid = folderId;
  uploadFileModal.dataset.folderid = folderId;
  newModal.showModal();
});

newFolder.addEventListener('click', () => {
  newModal.close();
  newFolderModal.showModal();
});
deleteFolder.addEventListener('click', () => {
  newModal.close();
  deleteFolderModal.showModal();
});
renameFolder.addEventListener('click', () => {
  newModal.close();
  renameFolderModal.showModal();
});
uploadFile.addEventListener('click', () => {
  newModal.close();
  uploadFileModal.showModal();
});

// Optional: auto-select first folder on page load
if (folderName.length > 0) folderName[0].click();
