        let currentPlayer = 'X';
        let gameBoard = ['', '', '', '', '', '', '', '', ''];
        let gameActive = true;
        let scoreA = 0;
        let scoreB = 0;
        let winningLine = [];

        const winningConditions = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];

        const cells = document.querySelectorAll('.cell');
        const currentTurnDisplay = document.getElementById('currentTurn');
        const scoreADisplay = document.getElementById('scoreA');
        const scoreBDisplay = document.getElementById('scoreB');
        const winnerModal = document.getElementById('winnerModal');
        const winnerText = document.getElementById('winnerText');

        cells.forEach(cell => {
            cell.addEventListener('click', handleCellClick);
        });

        function handleCellClick(event) {
            const clickedCell = event.target;
            const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

            if (gameBoard[clickedCellIndex] !== '' || !gameActive) {
                return;
            }

            gameBoard[clickedCellIndex] = currentPlayer;
            updateCell(clickedCell, currentPlayer);
            checkResult();
        }

        function updateCell(cell, player) {
            cell.textContent = player;
            cell.classList.add(player.toLowerCase());
            cell.classList.add('disabled');
        }

        function checkResult() {
            let roundWon = false;
            
            for (let i = 0; i < winningConditions.length; i++) {
                const winCondition = winningConditions[i];
                const a = gameBoard[winCondition[0]];
                const b = gameBoard[winCondition[1]];
                const c = gameBoard[winCondition[2]];

                if (a === '' || b === '' || c === '') {
                    continue;
                }

                if (a === b && b === c) {
                    roundWon = true;
                    winningLine = winCondition;
                    break;
                }
            }

            if (roundWon) {
                announceWinner();
                highlightWinningLine();
                return;
            }

            const roundDraw = !gameBoard.includes('');
            if (roundDraw) {
                announceDraw();
                return;
            }

            changePlayer();
        }

        function changePlayer() {
            currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
            updateTurnDisplay();
        }

        function updateTurnDisplay() {
            if (currentPlayer === 'X') {
                currentTurnDisplay.textContent = "Team A's Turn (X)";
                currentTurnDisplay.className = 'current-turn team-a-turn';
            } else {
                currentTurnDisplay.textContent = "Team B's Turn (O)";
                currentTurnDisplay.className = 'current-turn team-b-turn';
            }
        }

        function announceWinner() {
            gameActive = false;
            
            if (currentPlayer === 'X') {
                scoreA++;
                scoreADisplay.textContent = scoreA;
                currentTurnDisplay.textContent = 'Team A Wins This Round!';
                currentTurnDisplay.className = 'current-turn team-a-turn';
                
                if (scoreA >= 10) {
                    showMatchWinner('Team A');
                }
            } else {
                scoreB++;
                scoreBDisplay.textContent = scoreB;
                currentTurnDisplay.textContent = 'Team B Wins This Round!';
                currentTurnDisplay.className = 'current-turn team-b-turn';
                
                if (scoreB >= 10) {
                    showMatchWinner('Team B');
                }
            }
        }

        function announceDraw() {
            gameActive = false;
            currentTurnDisplay.textContent = "It's a Draw!";
            currentTurnDisplay.className = 'current-turn';
        }

        function highlightWinningLine() {
            winningLine.forEach(index => {
                cells[index].classList.add('winner');
            });
        }

        function resetGame() {
            gameBoard = ['', '', '', '', '', '', '', '', ''];
            gameActive = true;
            currentPlayer = 'X';
            winningLine = [];
            
            cells.forEach(cell => {
                cell.textContent = '';
                cell.className = 'cell';
            });
            
            updateTurnDisplay();
        }

        function newMatch() {
            scoreA = 0;
            scoreB = 0;
            scoreADisplay.textContent = '0';
            scoreBDisplay.textContent = '0';
            resetGame();
        }

        function showMatchWinner(team) {
            winnerText.textContent = `${team} wins the championship with ${team === 'Team A' ? scoreA : scoreB} points!`;
            winnerModal.classList.add('show');
            gameActive = false;
        }

        function closeModal() {
            winnerModal.classList.remove('show');
            newMatch();
        }

        // Initialize the game
        updateTurnDisplay();
    