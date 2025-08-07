const btn_menu=document.getElementById('btn_menu')
const menu=document.querySelector('ul')
const fundo=document.getElementById('fundo')
const links=document.querySelectorAll('ul li a')
const btn_area=document.querySelector('.btn-area')

btn_menu.addEventListener('click', ()=>{
    if(menu.classList.contains('active')){
        fundo.style.display='block'
    }
    else{
        menu.classList.add('active')
        fundo.style.display='block'
        btn_area.style.display='flex'
    }
})
links.forEach(link=>{
    link.addEventListener('click', ()=>{
          if(menu.classList.contains('active')){
            menu.classList.remove('active')
            fundo.style.display='none'
            btn_area.style.display='none'
        }
    })
})

const fechar=(closer, container)=>{
    closer.addEventListener('click', ()=>{
        if(container.classList.contains('active')){
            container.classList.remove('active')
            fundo.style.display='none'
            btn_area.style.display='none'
        }
    })
}
fechar(fundo, menu)