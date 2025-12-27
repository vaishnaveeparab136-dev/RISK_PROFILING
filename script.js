// Question data with scores
const questions = [
    {
        id: 1,
        text: "If the performance of an investment you have recently made is below your expectations or in negative, how would you feel?",
        options: [
            { id: "q1a", value: "a", text: "A) Very upset", score: 10 },
            { id: "q1b", value: "b", text: "B) Somewhat upset, but hope that it will improve in the future", score: 20 },
            { id: "q1c", value: "c", text: "C) Uneasy but willing to take it in my stride", score: 30 },
            { id: "q1d", value: "d", text: "D) Not upset because I know that all investments carry risk", score: 40 }
        ]
    },
    {
        id: 2,
        text: "What do you normally associate the word 'Risk' with?",
        options: [
            { id: "q2a", value: "a", text: "A) Danger", score: 10 },
            { id: "q2b", value: "b", text: "B) Uncertainty", score: 20 },
            { id: "q2c", value: "c", text: "C) Opportunity", score: 30 },
            { id: "q2d", value: "d", text: "D) Thrill", score: 40 }
        ]
    },
    {
        id: 3,
        text: "Do you require any income from this investment portfolio to take care of your expenses during the investment horizon indicated by you above?",
        options: [
            { id: "q3a", value: "a", text: "A) I need regular income to cover my expenses", score: 10 },
            { id: "q3b", value: "b", text: "B) I require moderate income to meet some of my expenses", score: 20 },
            { id: "q3c", value: "c", text: "C) I may need minimal income for specific purposes", score: 30 },
            { id: "q3d", value: "d", text: "D) I do not require any income and can reinvest all earnings", score: 40 }
        ]
    },
    {
        id: 4,
        text: "When you invest your money in any instrument, what thought comes to your mind first?",
        options: [
            { id: "q4a", value: "a", text: "A) I should not lose my money", score: 10 },
            { id: "q4b", value: "b", text: "B) This should not turn out to be a bad investment", score: 20 },
            { id: "q4c", value: "c", text: "C) This should turn out to be a good investment", score: 30 },
            { id: "q4d", value: "d", text: "D) I know this is a good decision", score: 40 }
        ]
    },
    {
        id: 5,
        text: "After you have made an investment, how do you usually feel?",
        options: [
            { id: "q5a", value: "a", text: "A) Very worried", score: 10 },
            { id: "q5b", value: "b", text: "B) Somewhat worried", score: 20 },
            { id: "q5c", value: "c", text: "C) Somewhat satisfied", score: 30 },
            { id: "q5d", value: "d", text: "D) Very satisfied", score: 40 }
        ]
    },
    {
        id: 6,
        text: "If you had the choice between a fixed salary and a partly variable one, depending on your performance and the profits of your company, which one would you prefer?",
        options: [
            { id: "q6a", value: "a", text: "A) I would prefer a fixed salary, even if it is small", score: 10 },
            { id: "q6b", value: "b", text: "B) I would prefer most of my salary to be fixed, with only a small variable part", score: 20 },
            { id: "q6c", value: "c", text: "C) I would prefer half my salary to be fixed and the other half to be variable", score: 30 },
            { id: "q6d", value: "d", text: "D) I would prefer most of my earnings to be performance-linked", score: 40 }
        ]
    },
    {
        id: 7,
        text: "If you had to make an investment decision without consulting or discussing it with anybody, how would you feel?",
        options: [
            { id: "q7a", value: "a", text: "A) Very unsure", score: 10 },
            { id: "q7b", value: "b", text: "B) Not very confident", score: 20 },
            { id: "q7c", value: "c", text: "C) Some what confident", score: 30 },
            { id: "q7d", value: "d", text: "D) Very confident", score: 40 }
        ]
    },
    {
        id: 8,
        text: "Experts tell you that investments are subject to risk and you have to be prepared for losses as well as gains. What is the level of loss in your investment that you are willing to accept?",
        options: [
            { id: "q8a", value: "a", text: "A) I would hate to see any kind of loss in my investments", score: 10 },
            { id: "q8b", value: "b", text: "B) I will be willing to take up to a 20% loss", score: 20 },
            { id: "q8c", value: "c", text: "C) I can perhaps bear a loss of up to 40%", score: 30 },
            { id: "q8d", value: "d", text: "D) I am willing to take any kind of loss", score: 40 }
        ]
    },
    {
        id: 9,
        text: "If you looked at the portfolio of the investments that you have already made, how would you characterise them?",
        options: [
            { id: "q9a", value: "a", text: "A) Only assured return investments", score: 10 },
            { id: "q9b", value: "b", text: "B) Limited investment in risky products", score: 20 },
            { id: "q9c", value: "c", text: "C) Divided between risky and safe products", score: 30 },
            { id: "q9d", value: "d", text: "D) Mostly risky investments", score: 40 }
        ]
    },
    {
        id: 10,
        text: "Interest rates can go up or down. If you had to take a loan and had the choice between a fixed rate and a variable one, which one would you prefer?",
        options: [
            { id: "q10a", value: "a", text: "A) I will always choose a fixed rate", score: 10 },
            { id: "q10b", value: "b", text: "B) I will choose a combination of 70% fixed and 30% variable", score: 20 },
            { id: "q10c", value: "c", text: "C) I will choose a combination of 30% fixed and 70% variable", score: 30 },
            { id: "q10d", value: "d", text: "D) I will choose 100% variable", score: 40 }
        ]
    },
    {
        id: 11,
        text: "How familiar are you with the share markets and stocks?",
        options: [
            { id: "q11a", value: "a", text: "A) Very little understanding or interest.", score: 10 },
            { id: "q11b", value: "b", text: "B) Have enough experience to understand the importance of diversification.", score: 20 },
            { id: "q11c", value: "c", text: "C) Know that markets fluctuate & different assets have different risk-return profile", score: 30 },
            { id: "q11d", value: "d", text: "D) Understand all investment sectors & know various factors influencing performance.", score: 40 }
        ]
    },
    {
        id: 12,
        text: "Equity assets can counter the eroding effect of inflation but is risky in short-term.",
        options: [
            { id: "q12a", value: "a", text: "A) I don't know what inflation is", score: 10 },
            { id: "q12b", value: "b", text: "B) Inflation may erode my savings but I have no tolerance for loss.", score: 20 },
            { id: "q12c", value: "c", text: "C) I am conscious of the risks inflation presents, but would prefer a middle ground.", score: 30 },
            { id: "q12d", value: "d", text: "D) I am comfortable with this trade off to beat inflation.", score: 40 }
        ]
    },
    {
        id: 13,
        text: "Which of the risk/return scenarios would you be most comfortable with?",
        options: [
            { id: "q13a", value: "a", text: "A) Low risk/return (maximum return 6% pa, minimum return 0% pa)", score: 10 },
            { id: "q13b", value: "b", text: "B) Moderate risk/return (maximum return 9% pa, minimum return -5% pa)", score: 20 },
            { id: "q13c", value: "c", text: "C) Above average risk/return (maximum return 12% pa, minimum return -10% pa)", score: 30 },
            { id: "q13d", value: "d", text: "D) High risk/return (maximum return 15% pa, minimum return -20% pa)", score: 40 }
        ]
    },
    {
        id: 14,
        text: "Your reaction if your investment dropped from Rs 1,00,000 to Rs 70,000?",
        options: [
            { id: "q14a", value: "a", text: "A) Move the entire investment to cash", score: 10 },
            { id: "q14b", value: "b", text: "B) Move some of the investment to cash", score: 20 },
            { id: "q14c", value: "c", text: "C) Give it some more time", score: 30 },
            { id: "q14d", value: "d", text: "D) Invest more in that investment", score: 40 }
        ]
    },
    {
        id: 15,
        text: "If you were investing in shares, which of the following would suit you best?",
        options: [
            { id: "q15a", value: "a", text: "A) I am not interested in shares", score: 10 },
            { id: "q15b", value: "b", text: "B) A blue chip portfolio which pays regular dividends", score: 20 },
            { id: "q15c", value: "c", text: "C) A mixture of large cap & mid cap shares", score: 30 },
            { id: "q15d", value: "d", text: "D) A portfolio of shares whose value could rise or fall dramatically", score: 40 }
        ]
    },
    {
        id: 16,
        text: "What's Your Age Bracket?",
        options: [
            { id: "q16a", value: "a", text: "A) More than 60", score: 10 },
            { id: "q16b", value: "b", text: "B) 45 to 60", score: 20 },
            { id: "q16c", value: "c", text: "C) 35 to 45", score: 30 },
            { id: "q16d", value: "d", text: "D) Less than 35", score: 40 }
        ]
    },
    {
        id: 17,
        text: "What's your current Income Level?",
        options: [
            { id: "q17a", value: "a", text: "A) Less than 6 lakhs p.a.", score: 10 },
            { id: "q17b", value: "b", text: "B) 6 to 12 lakhs p.a.", score: 20 },
            { id: "q17c", value: "c", text: "C) 12 to 24 lakhs p.a.", score: 30 },
            { id: "q17d", value: "d", text: "D) More than 24 lakhs p.a.", score: 40 }
        ]
    },
    {
        id: 18,
        text: "What's your current type of Occupation?",
        options: [
            { id: "q18a", value: "a", text: "A) Retired", score: 10 },
            { id: "q18b", value: "b", text: "B) Salaried", score: 20 },
            { id: "q18c", value: "c", text: "C) Professional", score: 30 },
            { id: "q18d", value: "d", text: "D) Business", score: 40 }
        ]
    },
    {
        id: 19,
        text: "What's your Investment Experience in Capital Markets / Stocks / Equity Mutual Funds?",
        options: [
            { id: "q19a", value: "a", text: "A) Less than 1 Year", score: 10 },
            { id: "q19b", value: "b", text: "B) 1 to 3 Years", score: 20 },
            { id: "q19c", value: "c", text: "C) 3 to 7 Years", score: 30 },
            { id: "q19d", value: "d", text: "D) More than 7 years", score: 40 }
        ]
    },
    {
        id: 20,
        text: "What's your typical Investment Time Horizon?",
        options: [
            { id: "q20a", value: "a", text: "A) Less than 1 Year", score: 10 },
            { id: "q20b", value: "b", text: "B) 1 to 3 Years", score: 20 },
            { id: "q20c", value: "c", text: "C) 3 to 7 Years", score: 30 },
            { id: "q20d", value: "d", text: "D) More than 7 years", score: 40 }
        ]
    }
];

// Risk profile categories based on the Excel file
const riskProfiles = [
    {
        minScore: 0,
        maxScore: 200,
        category: "Low",
        type: "Very Cautious Investor",
        equity: "0-10%",
        debt: "40-80%",
        liquid: "40-50%"
    },
    {
        minScore: 201,
        maxScore: 350,
        category: "Moderately Low",
        type: "Cautious Investor",
        equity: "10-30%",
        debt: "30-70%",
        liquid: "30-40%"
    },
    {
        minScore: 351,
        maxScore: 500,
        category: "Moderate",
        type: "Moderate Investor",
        equity: "30-50%",
        debt: "20-50%",
        liquid: "20-30%"
    },
    {
        minScore: 501,
        maxScore: 650,
        category: "Moderately High",
        type: "Aggressive Investor",
        equity: "50-70%",
        debt: "10-30%",
        liquid: "10-20%"
    },
    {
        minScore: 651,
        maxScore: 800,
        category: "High",
        type: "Very Aggressive Investor",
        equity: "70-100%",
        debt: "0-10%",
        liquid: "0-10%"
    }
];

// Initialize the questionnaire
document.addEventListener('DOMContentLoaded', function() {
    const questionsContainer = document.getElementById('questions-container');
    
    // Render all questions
    questions.forEach((question, index) => {
        const questionElement = document.createElement('div');
        questionElement.className = 'question';
        questionElement.innerHTML = `
            <div class="question-text">${index + 1}. ${question.text}</div>
            <div class="options">
                ${question.options.map(option => `
                    <div class="option" data-question="${question.id}" data-value="${option.value}">
                        <input type="radio" id="${option.id}" name="q${question.id}" value="${option.value}">
                        <label for="${option.id}">${option.text}</label>
                    </div>
                `).join('')}
            </div>
        `;
        questionsContainer.appendChild(questionElement);
    });
    
    // Add event listeners for option selection
    document.querySelectorAll('.option').forEach(option => {
        option.addEventListener('click', function() {
            const questionId = this.getAttribute('data-question');
            const value = this.getAttribute('data-value');
            
            // Remove selected class from all options in this question
            document.querySelectorAll(`.option[data-question="${questionId}"]`).forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Add selected class to clicked option
            this.classList.add('selected');
            
            // Check the radio button
            const radio = this.querySelector('input[type="radio"]');
            radio.checked = true;
            
            updateProgress();
        });
    });
    
    // Form submission handler
    document.getElementById('risk-questionnaire').addEventListener('submit', function(e) {
        e.preventDefault();
        calculateScore();
    });
    
    // Reset button handler
    document.getElementById('reset-btn').addEventListener('click', function() {
        resetQuestionnaire();
    });
});

// Update progress bar
function updateProgress() {
    const totalQuestions = questions.length;
    const answeredQuestions = document.querySelectorAll('input[type="radio"]:checked').length;
    const progressPercentage = (answeredQuestions / totalQuestions) * 100;
    
    document.getElementById('progress').style.width = `${progressPercentage}%`;
}

// Calculate the risk score
function calculateScore() {
    let totalScore = 0;
    let allAnswered = true;
    
    questions.forEach(question => {
        const selectedOption = document.querySelector(`input[name="q${question.id}"]:checked`);
        
        if (selectedOption) {
            const optionValue = selectedOption.value;
            const optionData = question.options.find(opt => opt.value === optionValue);
            totalScore += optionData.score;
        } else {
            allAnswered = false;
        }
    });
    
    if (!allAnswered) {
        alert('Please answer all questions before calculating your risk profile.');
        return;
    }
    
    displayResults(totalScore);
}

// Display the results
function displayResults(score) {
    const resultsContainer = document.getElementById('results-container');
    const profile = determineRiskProfile(score);
    
    resultsContainer.innerHTML = `
        <div class="score-display">
            <h2>Your Risk Profile Score is: ${score}</h2>
        </div>
        
        <div class="profile-category">
            <div class="category-name">${profile.category} Risk Profile</div>
            <div class="investor-type">${profile.type}</div>
        </div>
        
        <h3><i class="fas fa-table me-2"></i>Risk Profile Category & Recommendation</h3>
        <table class="results-table">
            <tr>
                <th>Risk Profile Score</th>
                <th>Risk Profile</th>
                <th>Type of Investor</th>
                <th>Equity</th>
                <th>Debt</th>
                <th>Liquid</th>
            </tr>
            ${riskProfiles.map(p => `
                <tr class="${score >= p.minScore && score <= p.maxScore ? 'highlight' : ''}">
                    <td>${p.minScore} - ${p.maxScore}</td>
                    <td>${p.category}</td>
                    <td>${p.type}</td>
                    <td>${p.equity}</td>
                    <td>${p.debt}</td>
                    <td>${p.liquid}</td>
                </tr>
            `).join('')}
        </table>
        
        
        
        <button onclick="window.location.reload()"><i class="fas fa-redo me-2"></i>Start Over</button>
    `;
    
    resultsContainer.style.display = 'block';
    
    // Scroll to results
    resultsContainer.scrollIntoView({ behavior: 'smooth' });
}

// Determine risk profile based on score
function determineRiskProfile(score) {
    for (const profile of riskProfiles) {
        if (score >= profile.minScore && score <= profile.maxScore) {
            return profile;
        }
    }
    
    // Default to conservative if score is below range
    if (score < riskProfiles[0].minScore) {
        return riskProfiles[0];
    }
    
    // Default to aggressive if score is above range
    return riskProfiles[riskProfiles.length - 1];
}

// Reset the questionnaire
function resetQuestionnaire() {
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.checked = false;
    });
    
    document.querySelectorAll('.option').forEach(option => {
        option.classList.remove('selected');
    });
    
    document.getElementById('progress').style.width = '0%';
    
    document.getElementById('results-container').style.display = 'none';
}