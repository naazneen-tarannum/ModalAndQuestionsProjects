//using selectors inside the element
const questions = document.querySelectorAll('.question')
questions.forEach((orange) => {
    const btn = orange.querySelector('.question-btn');
    btn.addEventListener('click', function(e){
        questions.forEach(function(item){
            if(item !== orange){
                item.classList.remove('show-text')
            }else if(item === orange){
                console.log('show-text')
            }
        })
        orange.classList.toggle('show-text')
    })
})

























// traversing the dom
// const btns = document.querySelectorAll('.question-btn');

// btns.forEach((btn) =>{
//     btn.addEventListener('click',(e)=> {
//         const question = e.currentTarget.parentElement.parentElement;
//         question.classList.toggle('show-text');
//     })
// })