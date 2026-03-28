document.addEventListener('DOMContentLoaded', () => {
  const confirmBtn = document.getElementById('confirmBtn')
  const screen1 = document.getElementById('screen1')
  const screen2 = document.getElementById('screen2')
  const heart = document.getElementById('heart')
  const calendarBtn = document.getElementById('calendarBtn')

  confirmBtn.addEventListener('click', () => {
    screen1.classList.add('hidden')
    screen2.classList.remove('hidden')

    // אנימציית לב
    heart.classList.remove('animate')
    void heart.offsetWidth
    heart.classList.add('animate')

    // פולס עדין לרקע
    document.body.animate([
      { filter: 'brightness(1)' },
      { filter: 'brightness(1.06)' },
      { filter: 'brightness(1)' }
    ], { duration: 700, iterations: 1 })
  })

  // קישור לגוגל קלנדר — 11-12 אפריל 2026
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'לילה בכרמי עבדת 🏜️',
    dates: '20260411T000000/20260412T235900',
    location: 'כרמי עבדת, הנגב',
    ctz: 'Asia/Jerusalem'
  })
  calendarBtn.setAttribute('href', `https://www.google.com/calendar/render?${params.toString()}`)
})
