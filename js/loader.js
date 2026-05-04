export function startLoader(isLoading) {
  if (!isLoading) {
    let preloader = document.querySelector('.preloader');
    preloader.classList.add('preloader--hidden');
  }
}