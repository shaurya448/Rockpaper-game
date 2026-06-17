let userscore=0;
let compscore=0;


let choice=document.querySelectorAll(".options");
let result=document.querySelector("#display");
let user=document.querySelector("#userscore");
let comp=document.querySelector("#compscore");


const compChoice=()=>{
    let str=["rock","paper","scissor"];
    let idx=Math.floor(Math.random()*3);
    return str[idx];

}

const drawGame=()=>{
    console.log("Game draw");
     result.innerText="Game draw. try again !!";
        result.style.backgroundColor=" rgb(34, 28, 28)";
}

const showWinner=(userWin,userchoice,computerChoice)=>{
    if(userWin){
        console.log("You Win");
        userscore++;
        user.innerText=userscore;
        result.innerText=`You Win.Your ${userchoice} beats ${computerChoice}` ;
        result.style.backgroundColor="Green";
    }
    else{
        console.log("You Loose!! Try Again");
         result.innerText=` You Loose.${computerChoice} beats Your ${userchoice}`;
         compscore++;
         comp.innerText=compscore;
        result.style.backgroundColor="Red";
    }

}


const playgame=(userchoice)=>{
        console.log("userchoice=",userchoice);
        //generate comp choice 
        const computerChoice=compChoice(); 
        console.log("computer choice=",computerChoice);


    if(userchoice===computerChoice){
        //draw game
        drawGame();
    }
    else{
        let userWin=true;
        if(userchoice==="rock"){
            //sciissors, papers
            userWin=computerChoice==="scissor"?true:false;
        }
        else if(userchoice==="paper"){
            // rock,scissors
            userWin=computerChoice==="rock"?true:false;
        }
        else{
            // scissors
            userWin=computerChoice==="paper"?true:false;
        }
     showWinner(userWin,userchoice,computerChoice); 
    }


}

choice.forEach((options)=>{
    console.log(options);
    options.addEventListener("click",()=>{
            let userchoice=options.getAttribute("id");
            playgame(userchoice);
            compChoice();

    });

});
