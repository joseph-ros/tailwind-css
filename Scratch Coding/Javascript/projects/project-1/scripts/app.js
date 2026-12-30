// Values (Numbers)
const ATTACK_VALUE = 5;
const STRONG_ATTACK_VALUE = 12;
const MONSTER_ATTACK_VALUE = 10;
const HEAL_VALUE = 10;

// Modes
const MODE_ATTACK = 'ATTACK';
const MODE_STRONG_ATTACK = 'STRONG_ATTACK';

// Logs
const LOG_EVENT_PLAYER_ATTACK = 'PLAYER_ATTACK';
const LOG_EVENT_PLAYER_STRONG_ATTACK = 'PLAYER_STRONG_ATTACK';
const LOG_EVENT_PLAYER_HEAL = 'PLAYER_HEAL';
const LOG_EVENT_MONSTER_ATTACK = 'MONSTER_ATTACK';
const LOG_EVENT_GAME_OVER = 'GAME_OVER';

// Confirms player's health value for Player and Monster
const enteredValue = prompt("Define the battle's starting health:", "100 (Default)");

let chosenMaxLife = parseInt(enteredValue);
let battleLog = [];

// Shows alert and gives health value of 100 as default if player's and monster's health value is invalid
if (isNaN(chosenMaxLife) || chosenMaxLife <= 0) {
    chosenMaxLife = 100;
    alert("Weakness is not an option! Invalid vitality entered — starting battle with life defaulted to 100.")
}

let currentMonsterHealth = chosenMaxLife;
let currentPlayerHealth = chosenMaxLife;
let hasBonusLife = true;

adjustHealthBars(chosenMaxLife);

// Log function
function writeToLog(event, value, monsterHealth, playerHealth) {
    let logEntry = { // Default log entries
            event: event,
            value: value,
            finalMonsterHealth: monsterHealth,
            finalPlayerHealth: playerHealth
        };
    if(event === LOG_EVENT_PLAYER_ATTACK) { // Log for player's attack
        logEntry.target = 'MONSTER'; // The target
    } else if(event === LOG_EVENT_PLAYER_STRONG_ATTACK) { // Log for player's strong attack
        logEntry.target = 'MONSTER'; // The target
    } else if(event === LOG_EVENT_MONSTER_ATTACK) { // Log for monster's attack
        logEntry.target = 'PLAYER'; // The target
    } else if(event === LOG_EVENT_PLAYER_HEAL) { // Log for player's healing
        logEntry.target = 'PLAYER'; // The target
    } 
    // Game over log omitted due to repetitive default log entries
    battleLog.push(logEntry);
}

// Resets game after finish game
function reset() {
    currentMonsterHealth = chosenMaxLife;
    currentPlayerHealth = chosenMaxLife;
    resetGame(chosenMaxLife);
}

// Ends game round if monster or player health is equal or below 0
function endRound() {
    const initialPlayerHealth = currentPlayerHealth;
    const playerDamage = dealPlayerDamage(MONSTER_ATTACK_VALUE);
    currentPlayerHealth -= playerDamage;
    writeToLog(
        LOG_EVENT_MONSTER_ATTACK, 
        playerDamage, 
        currentMonsterHealth, 
        currentPlayerHealth
    );

    if (currentPlayerHealth <= 0 && hasBonusLife) {
        hasBonusLife = false;
        removeBonusLife();
        currentPlayerHealth = initialPlayerHealth;
        setPlayerHealth(initialPlayerHealth);
        alert('Darkness closed in, but your Bonus Life refused to let you fall!');
    }

    if (currentMonsterHealth <= 0 && currentPlayerHealth > 0) {
        alert('Monster Eliminated. Mission accomplished!');
    } else if (currentPlayerHealth <= 0 && currentMonsterHealth > 0) {
        alert('Game Over! The monster got the best of you this time.');
    } else if (currentPlayerHealth <= 0 && currentMonsterHealth <= 0) {
        alert('Both warriors have collapse from exhaustion. Neither claims victory!');
    }

    if (currentMonsterHealth <= 0 || currentPlayerHealth <= 0) {
        reset();
    }
}


// Attack monster function
function attackMonster(mode) {
    let maxDamage;

    if (mode === MODE_ATTACK) {
        maxDamage = ATTACK_VALUE;
    } else if (mode === MODE_STRONG_ATTACK) {
        maxDamage = STRONG_ATTACK_VALUE;
    }

    const damage = dealMonsterDamage(maxDamage);
    currentMonsterHealth -= damage;
    endRound();
}

// Player attack function
function attackHandler() {
    attackMonster(MODE_ATTACK);
}

// Player strong attack function
function strongAttackHandler() {
    attackMonster(MODE_STRONG_ATTACK);
}

// Player healing function
function healPlayerHandler() {
    let healValue;

    if (currentPlayerHealth >= chosenMaxLife - HEAL_VALUE) {
        alert("You cannot heal past your battle scars!");
        healValue = chosenMaxLife - currentPlayerHealth;
    } else {
        healValue = HEAL_VALUE;
    }

    increasePlayerHealth(HEAL_VALUE);
    currentPlayerHealth += HEAL_VALUE;
    endRound();
}

// Print log function
function printLogHandler() {
    console.log(battleLog);
}

// Button event listeners
attackBtn.addEventListener('click', attackHandler);
strongAttackBtn.addEventListener('click', strongAttackHandler);
healBtn.addEventListener('click', healPlayerHandler);
logBtn.addEventListener('click', printLogHandler);