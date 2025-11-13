// ============================================================================
// BOOSTBUSTER - COMPLETE JAVASCRIPT FIXES
// Add this entire file to the end of player.html <script> section
// OR replace the existing functions if they already exist
// ============================================================================

// ============================================================================
// PROFILE PAGE - Colored Indicator Bars
// ============================================================================

// FUNCTION 1: Enhanced renderProfile for colored bars
// Replace the indicators section in your renderProfile function (around line 375)
// Find where it says "// Indicators" and replace that entire section with this:

function renderProfileIndicators(player) {
    // Indicators with colored bars
    const indicatorsHtml = player.boost_indicators.map((indicator, index) => {
        // Extract percentage if present (e.g., "Winrate spike (95.0%)")
        const percentMatch = indicator.match(/\((\d+\.?\d*)%\)/);
        const percent = percentMatch ? parseFloat(percentMatch[1]) : 50;
        
        // Determine severity class
        let severityClass = 'low';
        if (percent >= 60) severityClass = 'high';
        else if (percent >= 30) severityClass = 'medium';
        
        return `<div class="indicator-bar ${severityClass}" data-percent="${percent}">
            <div class="indicator-bar-content">
                <span class="indicator-text">${indicator}</span>
                <span class="indicator-percentage">${Math.round(percent)}%</span>
            </div>
        </div>`;
    }).join('');

    document.getElementById('boostIndicators').innerHTML = indicatorsHtml || 
        '<div class="indicator-bar low"><div class="indicator-bar-content"><span class="indicator-text">No significant indicators detected</span></div></div>';

    // Animate bars after render
    setTimeout(() => {
        document.querySelectorAll('.indicator-bar').forEach(bar => {
            const percent = bar.getAttribute('data-percent') || 0;
            bar.style.setProperty('--bar-percent', percent);
        });
    }, 100);
}

// ============================================================================
// LIVE GAME PAGE - Fixed Layout
// ============================================================================

// FUNCTION 2: Fixed renderLoadingPlayer (replace around line 579)
function renderLoadingPlayer(player, globalIndex) {
    const highlightClass = player.is_searched_player ? 'searched-player' : '';
    
    return `
        <div class="live-player ${highlightClass}" id="player-${globalIndex}">
            <div class="player-champion">
                <img src="https://ddragon.leagueoflegends.com/cdn/14.23.1/img/champion/${getChampionById(player.champion_id)}.png" 
                     class="champion-portrait" alt="Champion">
                <div class="summoner-spells">
                    <img src="https://ddragon.leagueoflegends.com/cdn/14.23.1/img/spell/${getSummonerSpellById(player.summoner1_id)}.png" class="spell-icon">
                    <img src="https://ddragon.leagueoflegends.com/cdn/14.23.1/img/spell/${getSummonerSpellById(player.summoner2_id)}.png" class="spell-icon">
                </div>
            </div>
            <div class="player-info">
                <div class="player-name-link loading">
                    <span class="loading-spinner">⏳</span>
                    Analyzing...
                </div>
                <div class="player-loading-text">Fetching games...</div>
            </div>
            <div class="player-score-column">
                <div class="player-boost-score loading">--</div>
                <div class="loading-status">
                    <div class="loading-bar-mini"></div>
                    <div style="font-size: 0.7rem; color: var(--gray); margin-top: 4px; text-align: center;">
                        Analyzing
                    </div>
                </div>
            </div>
        </div>
    `;
}

// FUNCTION 3: Fixed updatePlayerCard (replace around line 688)
function updatePlayerCard(index, player) {
    const playerElement = document.getElementById(`player-${index}`);
    if (!playerElement) return;
    
    // Cache player data
    analyzedPlayers[index] = player;
    
    const highlightClass = player.is_searched_player ? 'searched-player' : '';
    
    // Handle streamer mode
    if (player.streamer_mode) {
        playerElement.className = `live-player ${highlightClass}`;
        playerElement.innerHTML = `
            <div class="player-champion">
                <img src="https://ddragon.leagueoflegends.com/cdn/14.23.1/img/champion/${getChampionById(player.champion_id)}.png" 
                     class="champion-portrait" alt="Champion">
                <div class="summoner-spells">
                    <img src="https://ddragon.leagueoflegends.com/cdn/14.23.1/img/spell/${getSummonerSpellById(player.summoner1_id)}.png" class="spell-icon">
                    <img src="https://ddragon.leagueoflegends.com/cdn/14.23.1/img/spell/${getSummonerSpellById(player.summoner2_id)}.png" class="spell-icon">
                </div>
            </div>
            <div class="player-info">
                <div class="player-name-link streamer">🔒 Streamer Mode</div>
                <div class="player-rank">Hidden</div>
            </div>
            <div class="player-score-column">
                <div class="player-boost-score clean">--</div>
                <div style="font-size: 0.7rem; color: var(--gray); text-align: center;">
                    Hidden
                </div>
            </div>
        `;
        return;
    }
    
    const scoreClass = player.boost_score < 30 ? 'clean' : player.boost_score < 60 ? 'suspicious' : 'boosted';
    
    // Get top 3 indicators only
    const top3 = player.boost_indicators && player.boost_indicators.length > 0 
        ? player.boost_indicators.slice(0, 3)
        : ['Clean'];
    
    // Format indicators to be shorter
    const formatIndicator = (indicator) => {
        // Shorten common phrases
        return indicator
            .replace('Winrate spike', 'WR spike')
            .replace('Champion pool shift', 'Champ shift')
            .replace('Role changes frequently', 'Role changes')
            .replace('Duo win streak', 'Duo streak')
            .replace('AI analysis:', 'AI:')
            .replace('Hybrid score', 'Hybrid')
            .substring(0, 25); // Limit length
    };
    
    playerElement.className = `live-player ${highlightClass}`;
    playerElement.innerHTML = `
        <div class="player-champion">
            <img src="https://ddragon.leagueoflegends.com/cdn/14.23.1/img/champion/${getChampionById(player.champion_id)}.png" 
                 class="champion-portrait" alt="Champion">
            <div class="summoner-spells">
                <img src="https://ddragon.leagueoflegends.com/cdn/14.23.1/img/spell/${getSummonerSpellById(player.summoner1_id)}.png" class="spell-icon">
                <img src="https://ddragon.leagueoflegends.com/cdn/14.23.1/img/spell/${getSummonerSpellById(player.summoner2_id)}.png" class="spell-icon">
            </div>
        </div>
        <div class="player-info">
            <a href="/player/${player.game_name}/${player.tag_line}" class="player-name-link" title="${player.game_name}#${player.tag_line}">
                ${player.game_name}#${player.tag_line}
            </a>
            <div class="player-rank">${player.tier || 'Unranked'} ${player.rank || ''} ${player.lp ? '• ' + player.lp + ' LP' : ''}</div>
            <div class="player-wr">${player.wins || 0}W ${player.losses || 0}L (${player.winrate || 0}%)</div>
        </div>
        <div class="player-score-column">
            <div class="player-boost-score ${scoreClass}">${player.boost_score}</div>
            <div class="indicator-mini-list">
                ${top3.map(ind => `<div class="indicator-mini">${formatIndicator(ind)}</div>`).join('')}
            </div>
        </div>
    `;
}

// FUNCTION 4: Fixed updatePlayerLoadingStatus
function updatePlayerLoadingStatus(index, status) {
    const playerElement = document.getElementById(`player-${index}`);
    if (!playerElement) return;
    
    const statusElement = playerElement.querySelector('.loading-status div:last-child');
    if (statusElement) {
        statusElement.textContent = status;
    }
}

// ============================================================================
// INTEGRATION INSTRUCTIONS
// ============================================================================

/*
TO USE THIS FILE:

Method 1 - Replace Individual Functions:
1. Find each function in your player.html
2. Replace it with the version above
3. For renderProfileIndicators, integrate into your existing renderProfile function

Method 2 - Call from Existing Functions:
Add this to your existing renderProfile function (around line 375):
    // After setting other profile data...
    renderProfileIndicators(player);

The other functions (renderLoadingPlayer, updatePlayerCard, updatePlayerLoadingStatus) 
should completely replace your existing versions.

IMPORTANT: After adding these functions, you must also add the corresponding CSS 
from the combined style.css file provided!
*/
