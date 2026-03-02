let score = JSON.parse(localStorage.getItem('score'));

      if (!score) {
        score = {
          wins: 0,
          losses: 0,
          ties: 0
        };
      }

      updateScoreElement();

      function autoPlay(){
        if(!isAutoPlaying){
          intervalId = setInterval(() => {
          playGame(pickComputerMove())
        },1000);
        isAutoPlaying = true;
        }else {
          clearInterval(intervalId);
          isAutoPlaying = false;
        }
      }
      document.querySelector('.js-rock-button')
        .addEventListener('click', () => {
          playGame('rock');
        });

      document.querySelector('.js-paper-button')
        .addEventListener('click', () => {
          playGame('paper');
        });
      
      document.querySelector('.js-scissors-button')
        .addEventListener('click', () => {
          playGame('scissors');
        });


      document.body.addEventListener('keydown', (event) => {
        if(event.key === 'r'){
          playGame('rock');
        } else if(event.key === 'p'){
          playGame('paper');
        } else if(event.key=== 's'){
          playGame('scissors');
        }
      })

      function playGame(playerMove) {
        const computerMove = pickComputerMove();

        let result = '';

        if (playerMove === computerMove) {
          result = 'Tie';
          // showResult(result);
          // showMoves(playerMove, computerMove);
        } else if (
          (playerMove === 'rock' && computerMove === 'scissors') ||
          (playerMove === 'paper' && computerMove === 'rock') ||
          (playerMove === 'scissors' && computerMove === 'paper')
        ) {
          result = 'you Win';
          // showResult(result);
          // showMoves(playerMove, computerMove);

        }
        else {
          result = 'you Lose';
          // showResult(result);
          // showMoves(playerMove, computerMove);
        }

        if (result === 'you Win') {
          score.wins += 1;
        } else if (result === 'you Lose') {
          score.losses += 1;
        } else {
          score.ties += 1;
        }

        localStorage.setItem('score', JSON.stringify(score));
        updateScoreElement();

        document.querySelector('.js-result')
          .innerHTML = `${result}`;

        document.querySelector('.js-moves')
            .innerHTML = ` You<img src="pictures/${playerMove}.png" class="move-icon">
      <img src="pictures/${computerMove}.png" class="move-icon"> Computer`;
          

        // alert(`you picked ${ playerMove }. computer picked ${ computerMove }. ${ result }.\nWins: ${ score.wins }, Losses: ${ score.losses }, Ties: ${ score.ties } `);
      }
      
      
      function updateScoreElement() {
        document.querySelector('.js-score')
            .innerHTML= `Wins: ${ score.wins }, Losses: ${ score.losses }, Ties: ${ score.ties }` ;

      }

      function pickComputerMove() {
        const randomNumber = Math.random();

        let computerMove = '';

        if (randomNumber >= 0 && randomNumber < 1 / 3) {
          computerMove = 'rock';
        } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
          computerMove = 'paper';
        } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
          computerMove = 'scissors';
        }
        return computerMove;
      }

      let isAutoPlaying = false;
      let intervalId;
      
      //const autoPlay = () => {
        
      //}; 

      
      // function showResult(result){
        

      // function showMoves(playerMove, computerMove) {
      //     }