var arr= [
    {dp:"https://images.unsplash.com/photo-1647960317699-c04e6bc3bb46?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    story:"https://images.unsplash.com/photo-1538523396059-8145b69118c4?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
     {dp:"https://images.unsplash.com/photo-1665615838598-7c436cd29f52?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    story:"https://images.unsplash.com/photo-1653443667522-a5b0eafb7082?q=80&w=729&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
     {dp:"https://plus.unsplash.com/premium_photo-1675200124904-dfadce24119f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    story:"https://plus.unsplash.com/premium_photo-1688580182502-88acb328abd4?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
      {dp:"https://plus.unsplash.com/premium_photo-1674069720136-008f302bff82?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    story:"https://plus.unsplash.com/premium_photo-1674069718122-4069ac599e91?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
]
var  lol = document.querySelector("#storyian")
var clutter = "" 

arr.forEach(function(elem ,idx){
    clutter +=`<div id="story"> <img id="story${idx}" src="${elem.dp}" alt="">
     </div> `

})
lol.innerHTML = clutter

lol.addEventListener("click", function(dets){
   document.querySelector("#fullScreen").style.display="block"
   // Extract numeric index from id string
   const index = parseInt(dets.target.id.replace("story", ""));
   document.querySelector("#fullScreen").style.backgroundImage=`url(${arr[index].story})`


   setTimeout(function(){
    document.querySelector("#fullScreen").style.display="none"
   },2500)
})


var con =document.querySelector("#phto")
var love =document.querySelector("i")


con.addEventListener("dblclick", function(){
    love.style.transform = "translate(-50%, -50%) scale(1)"
    love.style.opacity = "0.8"
    
    setTimeout(function(){
        love.style.transform = "translate(-50%, -50%) scale(0)"
        love.style.opacity = "0"
    },1200)

      setTimeout(function(){
        love.style.transform = "translate(-50%, -50%) scale(1)"
    },2200)

})


  