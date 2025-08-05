const btn_menu=document.getElementById('btn_menu')
const menu=document.querySelector('ul')
const fundo=document.getElementById('fundo')

const display=(button, container)=>{
    if(window.getComputedStyle(container).visibility==='hidden'){

        button.addEventListener('click',()=>{
            container.classList.add('active')
            fundo.style.display='block'
        })
    }else{
        container.classList.remove('active')
        fundo.style.display='none'
    }
}

const fechar=(closer,container)=>{
    if(window.getComputedStyle(container).visibility==='hidden'){
        closer.addEventListener('click', ()=>{
            container.classList.remove('active')
            fundo.style.display='none'
        })
    }
}


display(btn_menu,menu)
fechar(fundo,menu)