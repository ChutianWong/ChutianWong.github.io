const dialog = document.querySelector('dialog')
if (dialog?.showModal) {
  for (const link of document.querySelectorAll('.figure')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return
      event.preventDefault()
      const image = link.querySelector('img')
      const target = dialog.querySelector('img')
      target.src = image.src
      target.alt = image.alt
      document.getElementById('caption').textContent = image.alt
      dialog.showModal()
    })
  }
  dialog.querySelector('button').addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return
    const box = dialog.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close()
  })
}
