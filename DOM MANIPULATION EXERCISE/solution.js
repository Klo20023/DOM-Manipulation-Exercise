const task_1 = document.querySelector('#task1');
task_1.innerText = "content changed";

const task_2 = document.querySelector('#task2');
task_2.innerHTML = "<button type=submit> Button";

const task_3 = document.querySelector('body');
task_3.style.backgroundColor = '#232323'

const task_4 = document.getElementsByClassName('item');

for(let item of task_4){
    item.style.border = "solid white"
};

const task_5 = document.querySelector('#task5');
const href = task_5.setAttribute('href', 'https://www.springboard.com/')

const task_6 = document.querySelector('#task6');
task_6.value = "DOM Master"

const task_7 = document.querySelector('#task7');
task_7.classList = 'new-class'

const task_8 = document.querySelector('#task8');
const element = document.createElement('Button');
task_8.append(element);
element.innerText = "Button boi"

const task_9 = document.querySelector('#task9')
task_9.remove()
