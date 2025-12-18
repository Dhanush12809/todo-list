let todoText = document.getElementById('input')
let todoBtn = document.getElementById('add-button')
let todoList = document.getElementById('add-task')

todoBtn.addEventListener('click', () => {
  if (todoText === '') return
  let li = document.createElement('li')
  let span = document.createElement('span')
  span.innerText = `Task ${todoText.value}`
  let delBtn = document.createElement('delete')
  delBtn.innerText = ' delete '
  delBtn.addEventListener('click', () => {
    li.remove()
  })
  todoList.appendChild(li)
  li.appendChild(span)
  li.appendChild(delBtn)
})
