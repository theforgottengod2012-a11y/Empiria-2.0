# Empiria v2 Advanced - Discord Bot

## Project Overview
A sophisticated, multi-purpose Discord bot with deep economy, clan, gaming, entertainment systems, AND **real-life government simulation**.

## Tech Stack
- **Framework**: discord.js v14, Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Language**: JavaScript (Node.js)
- **Voice**: @discordjs/voice (music support)

## Core Systems

### 💰 Economy System
- Wallet & Bank management
- Work & Daily rewards with automatic tax collection
- Prestige system
- Gambling (Blackjack, Coinflip, Slots, Roulette, Dice) with gambling taxes
- Farming (fields, seeds, crops)
- Pet system (ownership, training, battles, evolution)
- Stardust/Cosmic Pass progression
- **TAX INTEGRATION**: Income taxes, gambling taxes, capital gains taxes automatically collected

### 👥 Clan System
- Create/join clans
- Clan wars & battles
- Clan treasury & fund management
- Clan stat upgrades
- Member roles and permissions

### 🛡️ Moderation & Security
- Ban, kick, timeout, jail commands
- AutoMod (spam detection, link detection)
- Anti-Nuke protection
- Captcha verification system
- AFK status tracking

### 🎮 Entertainment
- Games: Chess, Connect4, Hangman, TicTacToe, Wordle, Trivia
- Fun commands: Memes, jokes, 8ball, interactions
- Giveaways with reroll capability
- Music player (play, skip, stop, queue)

### 🏛️ Government System (REAL-LIFE INTEGRATED)
Complete government simulation that integrates with the economy:

**Government Types**: Democracy, Monarchy, Autocracy, Republic

**Automatic Tax Collection**:
- Income Tax (0-100%) - Collected from daily rewards and work earnings
- Gambling Tax (0-100%) - Collected from coinflip/gambling wins
- Capital Gains Tax (0-100%) - Collected from special earnings
- Business Tax (0-100%) - Collected from business activities
- Wealth Tax (0-100%) - For accumulated wealth

**Tax System Flow**:
1. User earns money (daily, work, gambling)
2. Taxes automatically deducted based on government rates
3. Net amount goes to user wallet
4. Tax revenue goes to government treasury

**Laws & Regulations**:
- Create custom laws with violation penalties
- Add server regulations by category
- Enable/disable laws and regulations
- Manual enforcement with fine system

**Law Enforcement**:
- Issue fines (automatically deduct from wallet)
- Track enforcement officers
- Fine history with reasons
- Automatic citizen registration on first earning

**Budget Management**:
- Treasury tracks all tax revenue
- Allocate funds to 5 categories:
  - Infrastructure
  - Healthcare
  - Education
  - Defense
  - Welfare

**Citizen Benefits** (Real-Life Mechanics):
- **Welfare Budget > $500k**: +5% bonus on daily rewards
- **Healthcare Budget > $500k**: Reduced injury on risky events
- **Education Budget > $500k**: +3% bonus on daily rewards
- **Infrastructure Budget > $500k**: Faster cooldowns
- **Defense Budget > $500k**: Protection from raids

**Leadership**:
- President position
- Vice President position
- Cabinet positions with salaries

**Elections**: Democratic government elections for positions

**Citizenship**: Track citizen status, reputation, and benefits

### Other Features
- Web dashboard (Discord OAuth2 authentication)
- Utility commands (user info, server info, translation)
- Ticket system
- Leaderboards

## Government System Integration with Economy

### How Taxes Work
When a user earns money through any economy activity:
```
Base Earnings → Tax Calculation → Net to User
                      ↓
              Treasury Accumulation
```

Example - Daily Reward with 10% Income Tax:
- Base: $1000
- Income Tax (10%): -$100
- Net: $900
- Treasury: +$100

### Benefits System
Users automatically see benefits based on government spending:
- Auto-register as citizens when they earn money
- Gain bonuses from government budget allocations
- View benefits with `/govbenefits` command

### Real-Life Mechanics
- **Progressive Taxation**: Higher tax rates reduce net earnings
- **Public Services**: Budget allocations create actual benefits
- **Economic Incentives**: Government spending stimulates economy through bonuses
- **Transparent System**: Users see exactly what taxes they pay and what benefits they receive
- **Fair Distribution**: All citizens benefit from shared treasury spending

## Commands

### Economy Commands (With Tax Integration)
- `$daily` - Claim daily reward (taxes applied)
- `$work` - Earn from work (taxes applied)
- `$coinflip` - Gambling (gambling tax applied)
- `$balance` - View wallet
- `$deposit/withdraw` - Bank management

### Government Commands

**Prefix Commands**:
- `$govsetup` - Setup government system
- `$laws add/list/remove/toggle` - Manage laws
- `$fine @user <amount> [reason]` - Issue fines
- `$budget view/allocate` - Budget management
- `$regulations add/list/remove/toggle` - Manage regulations
- `$treasury` - View treasury
- `$govbenefits` - View your government benefits

**Slash Commands** (Recommended):
- `/govsetup` - Setup with subcommands
- `/laws` - Manage laws
- `/fine` - Issue fines
- `/budget` - Manage budget
- `/treasury` - View treasury
- `/regulations` - Manage regulations
- `/govbenefits` - View benefits

## Setup Instructions

### Enable Government System
1. Admin runs: `/govsetup enable`
2. Set government type: `/govsetup type <democracy/monarchy/autocracy/republic>`
3. Set leadership: `/govsetup president @user` and `/govsetup vicepres @user`
4. Configure taxes: `/govsetup taxes <type> <percentage>`

### Create Laws & Regulations
1. `/laws add <name> <description> [penalty]`
2. `/regulations add <name> <category> <rules>`
3. Enable/disable as needed

### Budget Management
1. `/budget allocate <category> <amount>`
2. Watch citizens get benefits automatically
3. Users see benefits in `/govbenefits`

## Database Models

### User Model (Extended for Government)
- Automatic citizenship registration on first earning
- Tracks earned money for taxation
- Tracks fines issued

### Government Model
```javascript
{
  guildId: String,
  government: { enabled, governmentType, presidentId, vicePresidentId },
  taxes: { incomeTax%, capitalGainsTax%, wealthTax%, businessTax%, gambling%, treasury },
  laws: [{ name, description, penalty, enabled }],
  enforcement: { fines, officers },
  regulations: [{ name, category, rules, enabled }],
  budget: { treasury, infrastructure, healthcare, education, defense, welfare },
  citizenship: [{ userId, status, reputation, joinedAt }],
  elections: [{ position, candidates, winner }]
}
```

## Key Files

### New Government System Files
- `src/database/models/Government.js` - Government data model
- `src/utils/governmentTax.js` - Tax collection & benefits system
- `src/modules/government/` - Prefix commands
- `src/slashCommands/government/` - Slash commands

### Modified Economy Files
- `src/modules/economy/daily.js` - Tax integration on daily rewards
- `src/modules/economy/coinflip.js` - Tax integration on gambling
- Future: Work, other economy activities

## Features Highlights

✅ **Automatic Tax Collection** - No manual tax collection needed
✅ **Real-Life Mechanics** - Progressive taxation, public services
✅ **Integrated Economy** - Uses same currency, no new money systems
✅ **Transparent System** - Users see exactly what they pay and receive
✅ **Dynamic Benefits** - Benefits appear/disappear based on budget spending
✅ **Scalable** - Works per-guild, each server has its own government
✅ **Interactive** - Admins control all tax rates and spending
✅ **Citizen-Focused** - All benefits are visible and trackable to users

## Technical Stack
- Modern async/await patterns
- MongoDB integration with Mongoose
- Discord.js v14 with slash commands
- Automatic citizenship tracking
- Real-time tax calculations
- Persistent government data

## Future Enhancements
- Election voting system
- Government bonds/loans
- Progressive taxation brackets
- Income redistribution events
- Corruption/embezzlement mechanics
- Government bonds that pay interest
- Tax audits and enforcement alerts
