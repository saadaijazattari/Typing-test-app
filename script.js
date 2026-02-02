const random=document.querySelector('#random')
const Generatebtn=document.querySelector('#Generatebtn')
const remove_txt_btn=document.querySelector('#remove_txt_btn')
const start_test_btn=document.querySelector('#start_test_btn')
const testSection=document.querySelector('#testSection')
const questiondiv=document.querySelector('#questiondiv')
const topdiv=document.querySelector('#topdiv') 
const clearTestBtn=document.querySelector('#clearTestBtn')
const endTestBtn=document.querySelector('#endTestBtn')
const resetTestBtn=document.querySelector('#resetTestBtn')
let timerSeconds=document.querySelector('#timerSeconds')
const modal=document.querySelector('#glassModal')
const myResultCorrectedWords=document.querySelector('#myResultCorrectedWords')
const myResultWrongWords=document.querySelector('#myResultWrongWords')
const MyResultSpeed=document.querySelector('#MyResultSpeed')
const MyQuestionTotalWords=document.querySelector('#MyQuestionTotalWords')





// start test function
function startTest(){
  if(!random.innerText) return
remove_txt_btn.classList.add('hidden')
start_test_btn.classList.add('hidden')
testSection.classList.remove('hidden')
questiondiv.innerText=random.innerText
topdiv.classList.add('hidden')
random.innerText=""
startTimer()

}

// display generated text in UI
function ShowUi(words){

random.innerText=words
remove_txt_btn.classList.remove('hidden')
start_test_btn.classList.remove('hidden')




}

// random text generator
function GenerateRandomText(){

  let TimerSetup=Number(document.querySelector('#TimerSetup').value.trim())
  
  const wordsArr=[]
  const inputValue=document.querySelector('#lengthInput').value
  if(!TimerSetup || TimerSetup <= 0) return
  else if(!inputValue) return
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const charArr=chars.split('')
  for(let i=1;i<=inputValue;i++){
    let RandomNumber=Math.floor(Math.random()*chars.length)
    wordsArr.push(charArr[RandomNumber])
  }
  const words=wordsArr.join(" ")
ShowUi(words)

  
}


// timer variable
let timer=0
let timeLeft=null

// start timer
function startTimer(){
   timer=Number(document.querySelector('#TimerSetup').value)
   timeLeft=setInterval( ()=>{
    timer--
    timerSeconds.innerText=timer
    if(timer<=0){

      stopTimer()
      openmodal()
    }
    
  }  ,1000)
  timerSeconds.innerText=timer



  
  
  
}


// close modal result
function closeModal(){
modal.classList.add('hidden')
}

// open modal result
function openmodal(){
modal.classList.remove('hidden')
}

// stop timer
function stopTimer(){

    clearInterval(timeLeft)
  
}

// clear test function
function clearTest(){
  topdiv.classList.remove('hidden')
  testSection.classList.add('hidden')
  const inputValue=document.querySelector('#lengthInput').value=""
  stopTimer()
}



// remove text function
function removeText(){
  random.innerText=""
  let inputValue=document.querySelector('#lengthInput').value=""
  let TimerSetup=Number(document.querySelector('#TimerSetup').value.trim().value="")
  
}

// for end task
function endTest(){
  stopTimer()
  openmodal()
  seeResult()
  const AsnswerBox=document.querySelector('#AsnswerBox').value=''
  
  


}



// see result
function seeResult(){
  const AsnswerBox=document.querySelector('#AsnswerBox').value
  const totalWords=questiondiv.innerText.split(' ').join('').length
  
  const myQuestion=questiondiv.innerText.split(' ').join('')
  const myAnswer=AsnswerBox.split(' ').join('')
  let wrongAnswer=0
  let correctAnswer=0

  for(let i=0;i<myAnswer.length;i++){
    if(myAnswer[i]===myQuestion[i]){
      correctAnswer++
    } else{
      wrongAnswer++
    }
  }
  wrongAnswer += Math.abs(myAnswer.length - myQuestion.length)

  console.log(wrongAnswer, "wrong answer");
  console.log(correctAnswer,"correct answer");
  const speed=calculateSpeed()
  console.log(speed,'return speed');
  
  console.log(totalWords, "total words");
  
  showModalData(correctAnswer,wrongAnswer,totalWords,speed)
  
}

// data show of modal
function showModalData(correctAnswer,wrongAnswer,totalWords,speed){
MyResultSpeed.innerText=speed + " WPM"
myResultCorrectedWords.innerText=correctAnswer
myResultWrongWords.innerText=wrongAnswer
MyQuestionTotalWords.innerText=totalWords
}

function calculateSpeed(){
  const Asnswerlength=document.querySelector('#AsnswerBox').value.length
  const originalTime=Number(document.querySelector('#TimerSetup').value)
  const timeUsed = originalTime - timer
  let timeInMinutes=timeUsed/60
  const WPM=Math.round(Asnswerlength/5/timeInMinutes)
  console.log(WPM, "speed of word per minute");
  return WPM
  

}


// reset Test
function resetTest(){
  closeModal()
  const AsnswerBox=document.querySelector('#AsnswerBox').value=""
  let TimerSetup=Number(document.querySelector('#TimerSetup').value.trim())
  timerSeconds.innerText=TimerSetup
  stopTimer()
  startTimer()
  

}

// event listeners
remove_txt_btn.addEventListener('click',removeText)
Generatebtn.addEventListener('click',GenerateRandomText)
start_test_btn.addEventListener('click',startTest)
clearTestBtn.addEventListener('click',clearTest)
endTestBtn.addEventListener('click',endTest)
resetTestBtn.addEventListener('click',resetTest)
