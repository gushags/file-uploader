// index.js

// Select all folder elements and file info container
const folderName = document.querySelectorAll('.folderName');
const folderArray = Array.from(folderName);
const fileInfo = document.querySelector('#file-info');
const newModal = document.querySelector('#new-modal');
const fileTableBody = document.querySelector('#file-table-body');

// Modal folder elements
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
const deleteFolderForm = document.querySelector('#delete-folder-form');
const renameFolderInput = document.querySelector('#rename-folder-input');
const deleteWarning = document.querySelector('#delete-warning');
const tableBody = document.getElementById('file-table-body');
const fileModal = document.querySelector('#file-modal');
const renameFile = document.querySelector('#rename-file');
const deleteFile = document.querySelector('#delete-file');
const deleteFileModal = document.querySelector('#delete-file-modal');
const renameFileModal = document.querySelector('#rename-file-modal');
const deleteFileForm = document.querySelector('#delete-file-form');
const renameFileForm = document.querySelector('#rename-file-form');
const fileDeleteWarning = document.querySelector('#file-delete-warning');
const renameFileInput = document.querySelector('#rename-file-input');
const downloadFileForm = document.querySelector('#download-file-form');
const downloadBtn = document.querySelector('#download-button');
const close = document.querySelectorAll('.close');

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
      <td data-fileid='${file.id}' data-ogname='${
      file.ogName
    }' data-pathname='${file.path}' class='update-file'></td>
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

    // Prep rename folder modal for rename action
    const currentFileName = e.target.textContent.trim();
    renameFolderInput.value = currentFileName;

    // Prep delete folder modal
    deleteWarning.textContent = `WARNING! Deleting the "${currentFileName}" folder will also delete its subfolders and all files in those folders. This cannot be undone.`;
    // Update breadcrumb
    fileInfo.dataset.folderid = folderId;
    fileInfo.textContent = buildBreadcrumb(folderId) + ' > ';

    // Fetch and display files
    await loadFolderFiles(folderId);
  });
});

// need constant function to remove delete option with
// root file (My Files) or else removeEventListener
// does not work
const openDeleteFolderModal = () => {
  newModal.close();
  deleteFolderModal.showModal();
};

// Open the 'new modal' and assign values to all
// possible actions
fileInfo.addEventListener('click', (e) => {
  const folderId = e.target.dataset.folderid;
  // if folder is root folder, disable delete option
  if (folderId == 1) {
    deleteFolder.classList.add('disable');
    deleteFolder.removeEventListener('click', openDeleteFolderModal);
  } else {
    deleteFolder.classList.remove('disable');
  }

  // change form action to use folderId
  newFolderForm.action = `/folder/${folderId}`;
  renameFolderForm.action = `/update/${folderId}`;
  uploadFileForm.action = `/upload/${folderId}`;
  deleteFolderForm.action = `/delete/folder/${folderId}?_method=DELETE`;

  // Show 'new modal' with folder CRUD options
  newModal.showModal();
});

// Add close button to all modals
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('close')) {
    e.preventDefault(); // just in case
    const dialog = e.target.closest('dialog');
    if (dialog) dialog.close();
  }
});

newFolder.addEventListener('click', () => {
  newModal.close();
  newFolderModal.showModal();
});
deleteFolder.addEventListener('click', openDeleteFolderModal);
renameFolder.addEventListener('click', () => {
  newModal.close();
  renameFolderModal.showModal();
});
uploadFile.addEventListener('click', () => {
  newModal.close();
  uploadFileModal.showModal();
});

// Open the 'file modal' and assign values to
// all possible actions
tableBody.addEventListener('click', (e) => {
  // check if the clicked element has the correct class
  if (e.target.classList.contains('update-file')) {
    const fileId = e.target.dataset.fileid;
    const currentFileName = e.target.dataset.ogname;

    // Prep delete file modal
    fileDeleteWarning.textContent = `WARNING! You are about to delete the file "${currentFileName}". This cannot be undone.`;

    // Prep rename file field modal
    renameFileInput.value = currentFileName;

    // Prep download field
    downloadFileForm.action = `/download/${fileId}`;

    // Prep the action fields
    renameFileForm.action = `/update/file/${fileId}`;
    deleteFileForm.action = `/delete/file/${fileId}?_method=DELETE`;

    // Show the modal with file CRUD actions
    fileModal.showModal();
  }
});

downloadBtn.addEventListener('click', () => {
  const fileId = downloadBtn.dataset.fileid;
  window.location.href = `/download/${fileId}`;
  fileModal.close();
});

// Add event listeners for file control
renameFile.addEventListener('click', () => {
  fileModal.close();
  renameFileModal.showModal();
});
deleteFile.addEventListener('click', () => {
  fileModal.close();
  deleteFileModal.showModal();
});

// Auto-select first folder on page load if a user is logged in
if (folderName.length > 0) folderName[0].click();
