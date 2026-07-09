const handleOnline = () => {
  console.log('index online');
  setTimeout(() => {
    const page = document.querySelector('.q-page-container');
    console.log('reload, check page', page);
    if (!page) {
      console.log('reload, page not found');
      window.location.reload();
    }
  }, 3000);
};

window.addEventListener('online', handleOnline);
