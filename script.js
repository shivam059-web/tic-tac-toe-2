            let board = [[' ',' ',' '],[' ',' ',' '],[' ',' ',' ']];
            let currentplayer=1;
            function checkwin(){

                for (let i = 0; i < 3; i++){
                    if(board[i][0]==board[i][1] && board[i][1]==board[i][2] && board[i][0]!=' ') return true;
                    else if(board[0][i]==board[1][i] && board[1][i]==board[2][i]&& board[0][i]!=' ') return true; 
                }
                if(board[0][0]==board[1][1] && board[1][1]==board[2][2]&& board[0][0]!=' ') return true;
                else if(board[2][0]==board[1][1] && board[1][1]==board[0][2] && board[2][0]!=' ') return true;
                return false;
            }
            function makemove(i,r,c){
                let mark;
                if (currentplayer==1) mark='X';
                else mark='O';
                board[r][c]=mark;
                document.querySelector('.display-value').innerHTML = `current player is ${mark}`; 
                document.querySelector(`.boxes${i}`).innerHTML = mark;
            }

            function resetbtn(){
                for (let i = 0; i < 3; i++) {
                    for (let j = 0; j < 3; j++) {
                        board[i][j] = ' ';
                    }
                }
                for (let i = 1; i <= 9; i++) {
                    document.querySelector(`.boxes${i}`).innerHTML = '';
                }
                document.querySelector('.display-value').innerHTML = '';
                currentplayer = 1;
            }
            function tictactoe(i){
                if(checkwin()){
                    alert('game over\n click on reset button');
                    return;
                }
                let r = Math.floor(Number((i-1)/3));
                let c = Number(((i-1)%3));
                if(board[r][c]=='X' || board[r][c]=='O'){
                    alert('already occupied');
                }
                else{
                    makemove(i,r,c);
                    if (checkwin()){
                        if(currentplayer == 1)  document.querySelector('.display-value').innerHTML = (`winner is player X`); 
                        else document.querySelector('.display-value').innerHTML = (`winner is player O`);
                        return;
                    }
                    currentplayer = 3-currentplayer;
                }
            }