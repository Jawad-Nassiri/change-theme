const themeColors = document.querySelector('.themes')


themeColors.addEventListener('click', (event) => {

  const newThemeColor = event.target.dataset.color;
  
  document.documentElement.style.setProperty('--dynamic-color', newThemeColor);

})