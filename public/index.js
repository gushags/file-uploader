// index.js

// make the selected folder active
const folderName = document.querySelectorAll('.folderName');
const folderArray = Array.from(folderName);
const fileInfo = document.querySelector('#file-info');

console.log(folderArray);

folderName.forEach((folder) => {
  folder.addEventListener('click', () => {
    folderName.forEach((folder) => {
      folder.classList.remove('focused');
    });
    folder.classList.add('focused');
    fileInfo.dataset.folderid = folder.dataset.folderid;
    const id = folderArray.indexOf(folder);
    displayFolderList(id);
  });
});

function displayFolderList(id) {
  const folderList = [];
  for (let i = 0; i < id + 1; i++) {
    folderList.push(folderArray[i].textContent + ' > ');
  }
  fileInfo.textContent = folderList.join('');
  fileInfo.addEventListener('click', displayMenu);
}

const displayMenu = () => {
  console.log('This is the menu displaying');
};

folderName[0].click();
