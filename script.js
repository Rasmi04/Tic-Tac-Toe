let boxes=document.querySelectorAll(".box");
let reset=document.querySelector("#reset");
let newGame=document.querySelector("#newgame");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let count=0;
let turn0=true;
const WinPatterns=[[0,1,2],[3,4,5],[6,7,8],[1,4,7],[2,5,8],[0,4,8],[2,4,6],[0,3,6]];

const resetGame=()=>{
    turn0=true;
    count=0;
    enableboxes();
    msgcontainer.classList.add("hide");
}

boxes.forEach((box)=> {
    box.addEventListener("click",()=>{
        console.log("box was clicked");
        if(turn0){
            box.innerText="O";
            turn0=false;
        }
        else{
            box.innerText="X";
            turn0=true;
        }
        box.disabled=true;
        count++;
         checkWinner();
    });
});

const disableboxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const enableboxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText=""; 
    }
}


const showWinner=(winner)=>{
    msg.innerText=`Congratulations, Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableboxes();
}

const checkWinner=()=>{
    for(let pattern of WinPatterns)
    {  
      let pos1= boxes[pattern[0]].innerText;
      let pos2  = boxes[pattern[1]].innerText;
      let pos3= boxes[pattern[2]].innerText;

          if(pos1 !="" && pos2!="" && pos3!=""){
          if(pos1==pos2 && pos2==pos3)
          {
            
            showWinner(pos1);
          }
        } 
        if(count==9)
        {
            msg.innerText="It's a Draw!";
            msgcontainer.classList.remove("hide");
            disableboxes();
        }
   
    }
};

newGame.addEventListener("click",resetGame);
reset.addEventListener("click",resetGame);
