/* Family Budget — Stage D2 money test: 12 topics x 5 questions (levels 1,1,2,2,3), English / Kannada / Hindi.
   Each question: [question, [RIGHT answer, wrong, wrong], why]. The app shuffles answer order (same order in every language). */
window.FMQ = {
T: [['budget', '📊', '#E6F4EA'], ['save', '🐷', '#FFF1D6'], ['safe', '🔒', '#E8F0FE'], ['interest', '➗', '#F3E8FD'], ['loan', '🏦', '#FDE8E7'], ['card', '💳', '#E3F6F5'],
    ['price', '🛒', '#FFF4E5'], ['deposit', '🏛️', '#EAF1FB'], ['fund', '🌱', '#E9F7EF'], ['insure', '🛡️', '#FDECF3'], ['govt', '🇮🇳', '#FFF3E0'], ['docs', '📁', '#EEF0F3']],
L: [0, 0, 1, 1, 2],
en: {
  budget: { n: 'Budget basics', tip: 'Make a simple plan at the start of each month: needs first, then savings, then wants.', q: [
    ['What is a budget?', ['A plan for how to use your money each month', 'A loan from the bank', 'A list of old bills only'], 'A budget is a plan made before spending. It tells you how much goes to each need, to savings and to wants.'],
    ['Income is ₹30,000. Spending is ₹27,000. How much is saved?', ['₹3,000', '₹57,000', '₹27,000'], '₹30,000 − ₹27,000 = ₹3,000. Saving = income minus spending.'],
    ['Which one is a need, not a want?', ['House rent', 'A new phone when the old one works', 'Eating out every weekend'], 'Needs are things the family cannot do without: rent, food, school fees, medicines. Wants can wait.'],
    ['When is the best time to keep savings aside?', ['On salary day, before spending', 'At month end, whatever is left', 'Only when there is a bonus'], 'Money left at month end is often zero. Keep savings aside first, then spend the rest.'],
    ['The 50-30-20 idea: 50% for needs, 30% for wants. What is the 20% for?', ['Savings and paying off loans', 'Festivals only', 'Buying gold only'], 'The last 20% builds your future: savings, emergency money and paying loans early.']
  ] },
  save: { n: 'Saving & emergency fund', tip: 'Build an emergency fund of 3–6 months of home costs, kept where you can take it out quickly.', q: [
    ['What is an emergency fund?', ['Money kept aside for sudden needs like a hospital bill or job loss', 'Money for shopping in a sale', 'Money lent to relatives'], 'An emergency fund saves you from taking costly loans when something sudden happens.'],
    ['Where should emergency money be kept?', ['A safe place you can take it out quickly, like a savings account or a short FD', 'In shares that go up and down', 'Lent to a friend'], 'Emergency money must be safe and quick to take out. Shares can fall just when you need the money.'],
    ['Home costs are ₹20,000 a month. How much is a 6-month emergency fund?', ['₹1,20,000', '₹20,000', '₹60,000'], '₹20,000 × 6 months = ₹1,20,000.'],
    ['Saving ₹100 every day for one year gives about…', ['₹36,500', '₹3,650', '₹10,000'], '₹100 × 365 days = ₹36,500. Small daily savings add up.'],
    ['Which habit helps saving the most?', ['An automatic transfer to savings on salary day', 'Keeping all money in the purse', 'Saving only coins'], 'When saving happens automatically, you do not have to remember it or fight the urge to spend.']
  ] },
  safe: { n: 'Safe banking & UPI', tip: 'Never share OTP or UPI PIN. To receive money you never need a PIN. For online fraud call 1930.', q: [
    ['To RECEIVE money on UPI, do you need to enter your UPI PIN?', ['No, the PIN is only for paying', 'Yes, always', 'Only for big amounts'], 'If someone asks you to enter your PIN to "receive" money, it is a fraud. The PIN only sends money out.'],
    ['Someone calls "from the bank" and asks for your OTP. What do you do?', ['Never share it; cut the call and call the number on your card or passbook', 'Share it quickly', 'Share only half of it'], 'Banks never ask for OTP, PIN or passwords. Anyone asking is trying to steal.'],
    ['A message says you won a prize and must pay a ₹500 "fee" to get it. This is…', ['Most likely a fraud', 'A lucky day', 'A normal bank rule'], 'Real prizes do not ask you to pay first. Delete such messages and do not click their links.'],
    ['Money was stolen online. Which number is the national cyber crime helpline?', ['1930', '100', '1098'], 'Call 1930 quickly, or report at cybercrime.gov.in. Calling fast gives the best chance to stop the money.'],
    ['A caller asks you to install a screen-sharing app to "help" with a refund. You should…', ['Refuse: they can see your PIN and OTP', 'Install it', 'Install it and remove it later'], 'Screen-sharing apps let strangers see everything on your phone, including OTPs. Never install them on a caller\'s request.']
  ] },
  interest: { n: 'Interest', tip: 'Interest helps you on savings and costs you on loans. Compound interest grows faster the longer you wait.', q: [
    ['You keep ₹1,000 at 10% simple interest for 1 year. How much do you get back?', ['₹1,100', '₹1,010', '₹2,000'], '10% of ₹1,000 = ₹100 interest. ₹1,000 + ₹100 = ₹1,100.'],
    ['What is interest?', ['Extra money for using money: you earn it on savings, you pay it on loans', 'A fee for opening an account', 'A kind of tax'], 'Banks pay you interest on deposits and charge you interest on loans.'],
    ['₹10,000 grows at 10% compound interest a year. After 2 years it is…', ['₹12,100', '₹12,000', '₹11,000'], 'Year 1: ₹11,000. Year 2: 10% of ₹11,000 = ₹1,100 more, so ₹12,100.'],
    ['What does "compound interest" mean?', ['Interest also earns interest', 'Interest only on the first amount', 'No interest at all'], 'Each year\'s interest is added to the amount, and next year interest is paid on the bigger amount.'],
    ['Rule of 72: at 8% a year, money doubles in about…', ['9 years', '4 years', '20 years'], '72 ÷ 8 = 9. Divide 72 by the yearly rate to guess how many years money takes to double.']
  ] },
  loan: { n: 'Loans & EMI', tip: 'Keep all EMIs below about one third of income, and borrow only from banks or RBI-registered lenders.', q: [
    ['What is an EMI?', ['The same amount paid every month to repay a loan', 'A bonus from the bank', 'A kind of insurance'], 'EMI = Equated Monthly Instalment. Each EMI pays part of the loan and part of the interest.'],
    ['A longer loan (more years) usually means…', ['A smaller EMI but more total interest', 'A smaller EMI and less interest', 'A bigger EMI'], 'Spreading the loan over more years lowers the EMI, but you pay interest for more years.'],
    ['All EMIs together should usually stay below about…', ['One third (30–40%) of monthly income', '80% of income', 'There is no limit'], 'If EMIs take too much income, there is little left for home costs and savings.'],
    ['Paying a little extra towards a home loan (prepayment) usually…', ['Cuts total interest and closes the loan early', 'Increases the interest', 'Makes no difference'], 'Extra payment reduces the amount you owe, so less interest is charged. Ask your bank about its prepayment rules.'],
    ['A loan app gives money in 5 minutes with no checks but wants your contacts and photos. This is…', ['A warning sign: borrow only from banks or RBI-registered lenders', 'Very safe', 'Normal for all loans'], 'Many illegal loan apps misuse contacts and photos to threaten people. Check the lender is registered with RBI.']
  ] },
  card: { n: 'Credit card & score', tip: 'Pay the full card bill by the due date, and pay every EMI on time to keep a good credit score.', q: [
    ['If you pay only the "minimum due" on a credit card…', ['Interest is charged on the rest, often 36–45% a year', 'There is no interest', 'The bank forgives the rest'], 'Card interest is among the costliest loans. Paying only the minimum lets the bill grow fast.'],
    ['The interest-free period on a credit card works only if you…', ['Pay the full bill by the due date', 'Pay the minimum due', 'Pay a few days late'], 'If the full bill is not paid, interest is charged and the free period is lost.'],
    ['A credit score (like CIBIL) goes from 300 to 900. A score of 750 or more is usually…', ['Good', 'Bad', 'The money you owe'], 'A higher score shows you repay on time. It helps you get loans more easily and at lower rates.'],
    ['What helps a credit score the most?', ['Paying every EMI and card bill on time', 'Applying for many loans at once', 'Closing all bank accounts'], 'On-time payments matter most. Many loan applications at once can lower the score.'],
    ['Taking cash from an ATM with a credit card…', ['Has fees, and interest starts from day one', 'Is free', 'Is the same as a debit card'], 'Cash withdrawal on a credit card has no interest-free period. Use it only in a real emergency.']
  ] },
  price: { n: 'Price rise (inflation)', tip: 'Prices rise every year. Savings should grow faster than prices, so do not keep big amounts as cash at home.', q: [
    ['What is inflation?', ['Prices of things going up over time', 'Prices going down', 'Salary going up'], 'Inflation means the same ₹100 buys less next year than today.'],
    ['Prices rise 6% a year and your savings earn 4%. What happens to what your money can buy?', ['It goes down', 'It goes up', 'It stays the same'], 'Your money grows 4% but prices grow 6%, so each year it buys a little less.'],
    ['Something costs ₹100 today. With a 10% price rise, next year it costs…', ['₹110', '₹100', '₹90'], '10% of ₹100 = ₹10, so ₹100 + ₹10 = ₹110.'],
    ['Keeping a big amount of cash at home for many years…', ['Loses value to price rise and can be stolen', 'Makes it grow', 'Is the best way to save'], 'Cash earns nothing, while prices keep rising. A bank deposit at least earns interest and is safer.'],
    ['At about 6% price rise a year, prices roughly double in about…', ['12 years', '6 years', '30 years'], 'Rule of 72: 72 ÷ 6 = 12 years. Plan big costs like studies with this in mind.']
  ] },
  deposit: { n: 'FD, RD & deposits', tip: 'FD = one lump sum, RD = a fixed amount every month. Both are safe and give a fixed interest.', q: [
    ['In an RD (recurring deposit) you…', ['Put a fixed amount every month', 'Put one big amount once', 'Borrow money every month'], 'An RD builds the saving habit: a fixed amount each month for a fixed time, with fixed interest.'],
    ['In an FD (fixed deposit) you…', ['Put one amount once, for a fixed time, at a fixed rate', 'Put a small amount every month', 'Take money out any time with no rule'], 'An FD locks one amount for a chosen time. The interest rate is fixed when you open it.'],
    ['Breaking an FD before its time usually means…', ['A slightly lower interest (a small penalty)', 'A bonus', 'It can never be broken'], 'Most FDs can be broken early, but the bank pays a little less interest. Check your bank\'s rule.'],
    ['Is money in a bank savings account or FD in India insured?', ['Yes, up to a limit per person per bank (DICGC)', 'No, never', 'Yes, any amount without limit'], 'DICGC insures bank deposits up to a set limit per person in each bank. Check the current limit at dicgc.org.in.'],
    ['Interest earned on an FD is…', ['Added to your income and taxed as per your slab', 'Always tax-free', 'Taxed only for senior citizens'], 'FD interest is taxable income. Banks may cut TDS; Form 15G/15H can help if your total income is below the tax limit.']
  ] },
  fund: { n: 'SIP & mutual funds', tip: 'Mutual funds go up and down. Start early, stay long, and buy only through registered people. This is learning, not advice.', q: [
    ['What is a SIP?', ['Putting a fixed amount regularly (like monthly) into a mutual fund', 'A type of loan', 'A type of insurance'], 'SIP = Systematic Investment Plan. A small fixed amount goes into a fund every month.'],
    ['Mutual fund returns are…', ['Not guaranteed; they go up and down', 'Fixed like an FD', 'Guaranteed by the government'], 'Fund values change with the market. Returns are not promised, especially in the short term.'],
    ['Why is starting a SIP early helpful?', ['More years for money to grow (compounding)', 'It always saves tax', 'Profit is guaranteed'], 'Time is the biggest help. The same monthly amount started 10 years earlier can grow much more.'],
    ['Before investing, check that the person selling is…', ['Registered (AMFI distributor or SEBI-registered adviser)', 'Friendly and polite', 'Popular on WhatsApp'], 'Registered people follow rules and can be complained about. You can check names on the AMFI and SEBI websites.'],
    ['Someone promises "double money in 1 year, no risk". This is…', ['A red flag: high return always comes with risk', 'A great plan', 'Normal'], 'No real investment doubles money in a year with no risk. Such promises are usually scams.']
  ] },
  insure: { n: 'Insurance', tip: 'Health cover for every family member and life cover for the earning member protect the family the most. Always tell the truth when buying.', q: [
    ['Health insurance helps pay for…', ['Hospital bills', 'Shopping', 'School fees'], 'A hospital stay can cost lakhs. Health insurance pays a large part of it.'],
    ['Term life insurance is meant to…', ['Give money to the family if the earning member passes away', 'Give returns like an FD', 'Pay hospital bills'], 'Term insurance is pure protection: a big cover for a small yearly premium, so the family can manage.'],
    ['A nominee is…', ['The person who gets the money if the policy or account holder passes away', 'The insurance agent', 'The bank manager'], 'Always add a nominee so the family gets the money without long paperwork.'],
    ['When buying insurance you should…', ['Tell the truth about health and habits', 'Hide illnesses to pay less', 'Let the agent fill everything without reading'], 'Hiding facts can make the company reject the claim when you need it most.'],
    ['In health insurance, a "waiting period" means…', ['Some illnesses are covered only after a set time from buying', 'You wait in the hospital queue', 'The bank waits before taking the premium'], 'Illnesses you already have, and some treatments, are covered only after the waiting period. Read it before buying.']
  ] },
  govt: { n: 'Government savings schemes', tip: 'Post office and bank schemes like PPF, Sukanya Samriddhi and Atal Pension are safe, long-term ways to save.', q: [
    ['Sukanya Samriddhi Yojana is a savings scheme for…', ['A girl child', 'Senior citizens only', 'Farmers only'], 'Parents can open it for a daughter below 10 years, to save for her studies and marriage.'],
    ['How long does a PPF account run?', ['15 years (can be extended in blocks of 5 years)', '1 year', '50 years'], 'PPF is a long-term saving with a 15-year lock. Small yearly deposits grow safely.'],
    ['Atal Pension Yojana gives…', ['A fixed monthly pension after age 60', 'A free house', 'A loan'], 'You pay a small amount every month while working, and get a fixed pension after 60.'],
    ['Where can you open a PPF or Sukanya Samriddhi account?', ['At a post office or an authorised bank', 'Only in mobile apps', 'At any shop'], 'These are government schemes, opened at post offices and authorised banks.'],
    ['Interest rates of small savings schemes like PPF are…', ['Reviewed by the government every quarter', 'Fixed forever', 'Set by each post office'], 'The government announces these rates every three months, so they can change.']
  ] },
  docs: { n: 'Papers & nominee', tip: 'Add nominees everywhere, keep one list of accounts and policies, and tell a trusted family member where it is.', q: [
    ['Why add a nominee to bank accounts and FDs?', ['So the family gets the money easily if something happens to you', 'To get higher interest', 'To get a loan'], 'Without a nominee, the family may need many papers and months to get the money.'],
    ['Where should details of accounts and policies be kept?', ['On one list kept safely, and a trusted family member knows where', 'Nowhere, only in memory', 'With a stranger'], 'In an emergency, the family should know what exists and where to find it.'],
    ['What is KYC?', ['Know Your Customer: proving your identity and address to a bank', 'A type of loan', 'A tax'], 'Banks and funds need KYC by law. Give KYC papers only to the bank or office directly.'],
    ['Posting photos of your PAN or Aadhaar card on social media is…', ['Risky: they can be misused for fraud loans', 'Safe', 'Required'], 'Thieves can use these photos to open fake accounts or take loans in your name.'],
    ['A will (written wish about property) helps the family to…', ['Avoid fights and transfer property smoothly', 'Pay less GST', 'Get loans'], 'A clear will tells who gets what. It saves the family from disputes and long court cases.']
  ] }
},
kn: {
  budget: { n: 'ಬಜೆಟ್ ಮೂಲಗಳು', tip: 'ಪ್ರತಿ ತಿಂಗಳ ಆರಂಭದಲ್ಲಿ ಸರಳ ಯೋಜನೆ ಮಾಡಿ: ಮೊದಲು ಅಗತ್ಯಗಳು, ನಂತರ ಉಳಿತಾಯ, ಆಮೇಲೆ ಆಸೆಗಳು.', q: [
    ['ಬಜೆಟ್ ಎಂದರೇನು?', ['ಪ್ರತಿ ತಿಂಗಳು ಹಣವನ್ನು ಹೇಗೆ ಬಳಸಬೇಕು ಎಂಬ ಯೋಜನೆ', 'ಬ್ಯಾಂಕಿನಿಂದ ಪಡೆಯುವ ಸಾಲ', 'ಹಳೆಯ ಬಿಲ್‌ಗಳ ಪಟ್ಟಿ ಮಾತ್ರ'], 'ಬಜೆಟ್ ಎಂದರೆ ಖರ್ಚು ಮಾಡುವ ಮೊದಲೇ ಮಾಡುವ ಯೋಜನೆ. ಯಾವ ಅಗತ್ಯಕ್ಕೆ, ಉಳಿತಾಯಕ್ಕೆ, ಆಸೆಗಳಿಗೆ ಎಷ್ಟು ಎಂದು ಹೇಳುತ್ತದೆ.'],
    ['ಆದಾಯ ₹30,000. ಖರ್ಚು ₹27,000. ಎಷ್ಟು ಉಳಿತಾಯ?', ['₹3,000', '₹57,000', '₹27,000'], '₹30,000 − ₹27,000 = ₹3,000. ಉಳಿತಾಯ = ಆದಾಯ ಕಳೆ ಖರ್ಚು.'],
    ['ಇವುಗಳಲ್ಲಿ ಯಾವುದು ಆಸೆಯಲ್ಲ, ಅಗತ್ಯ?', ['ಮನೆ ಬಾಡಿಗೆ', 'ಹಳೆಯ ಫೋನ್ ಸರಿಯಾಗಿದ್ದರೂ ಹೊಸ ಫೋನ್', 'ಪ್ರತಿ ವಾರಾಂತ್ಯ ಹೊರಗೆ ಊಟ'], 'ಅಗತ್ಯಗಳು ಎಂದರೆ ಕುಟುಂಬಕ್ಕೆ ಬೇಕೇ ಬೇಕಾದವು: ಬಾಡಿಗೆ, ಊಟ, ಶಾಲೆ ಶುಲ್ಕ, ಔಷಧಿ. ಆಸೆಗಳು ಕಾಯಬಹುದು.'],
    ['ಉಳಿತಾಯದ ಹಣ ಎತ್ತಿಡಲು ಸರಿಯಾದ ಸಮಯ ಯಾವುದು?', ['ಸಂಬಳದ ದಿನವೇ, ಖರ್ಚು ಮಾಡುವ ಮೊದಲು', 'ತಿಂಗಳ ಕೊನೆಯಲ್ಲಿ ಉಳಿದಷ್ಟು', 'ಬೋನಸ್ ಬಂದಾಗ ಮಾತ್ರ'], 'ತಿಂಗಳ ಕೊನೆಗೆ ಹೆಚ್ಚಾಗಿ ಏನೂ ಉಳಿಯುವುದಿಲ್ಲ. ಮೊದಲು ಉಳಿತಾಯ ಎತ್ತಿಡಿ, ಉಳಿದದ್ದನ್ನು ಖರ್ಚು ಮಾಡಿ.'],
    ['50-30-20 ನಿಯಮ: 50% ಅಗತ್ಯಗಳಿಗೆ, 30% ಆಸೆಗಳಿಗೆ. 20% ಯಾವುದಕ್ಕೆ?', ['ಉಳಿತಾಯ ಮತ್ತು ಸಾಲ ತೀರಿಸಲು', 'ಹಬ್ಬಗಳಿಗೆ ಮಾತ್ರ', 'ಚಿನ್ನ ಕೊಳ್ಳಲು ಮಾತ್ರ'], 'ಕೊನೆಯ 20% ನಿಮ್ಮ ಭವಿಷ್ಯ ಕಟ್ಟುತ್ತದೆ: ಉಳಿತಾಯ, ತುರ್ತು ಹಣ ಮತ್ತು ಸಾಲ ಬೇಗ ತೀರಿಸುವುದು.']
  ] },
  save: { n: 'ಉಳಿತಾಯ ಮತ್ತು ತುರ್ತು ನಿಧಿ', tip: '3–6 ತಿಂಗಳ ಮನೆ ಖರ್ಚಿನಷ್ಟು ತುರ್ತು ನಿಧಿ ಕೂಡಿಸಿ, ಬೇಗ ತೆಗೆಯಬಹುದಾದ ಕಡೆ ಇಡಿ.', q: [
    ['ತುರ್ತು ನಿಧಿ ಎಂದರೇನು?', ['ಆಸ್ಪತ್ರೆ ಖರ್ಚು ಅಥವಾ ಕೆಲಸ ಹೋದಂತಹ ದಿಢೀರ್ ಅಗತ್ಯಕ್ಕೆ ಎತ್ತಿಟ್ಟ ಹಣ', 'ಸೇಲ್‌ನಲ್ಲಿ ಶಾಪಿಂಗ್‌ಗೆ ಹಣ', 'ಸಂಬಂಧಿಕರಿಗೆ ಕೊಟ್ಟ ಸಾಲ'], 'ದಿಢೀರ್ ಸಮಸ್ಯೆ ಬಂದಾಗ ದುಬಾರಿ ಸಾಲ ತೆಗೆದುಕೊಳ್ಳದಂತೆ ತುರ್ತು ನಿಧಿ ಕಾಪಾಡುತ್ತದೆ.'],
    ['ತುರ್ತು ಹಣವನ್ನು ಎಲ್ಲಿ ಇಡಬೇಕು?', ['ಉಳಿತಾಯ ಖಾತೆ ಅಥವಾ ಕಡಿಮೆ ಅವಧಿಯ FD ಯಂತಹ, ಬೇಗ ತೆಗೆಯಬಹುದಾದ ಸುರಕ್ಷಿತ ಕಡೆ', 'ಏರಿಳಿಯುವ ಷೇರುಗಳಲ್ಲಿ', 'ಸ್ನೇಹಿತರಿಗೆ ಸಾಲವಾಗಿ'], 'ತುರ್ತು ಹಣ ಸುರಕ್ಷಿತವಾಗಿರಬೇಕು ಮತ್ತು ಬೇಗ ಸಿಗಬೇಕು. ಹಣ ಬೇಕಾದಾಗಲೇ ಷೇರುಗಳು ಇಳಿದಿರಬಹುದು.'],
    ['ಮನೆ ಖರ್ಚು ತಿಂಗಳಿಗೆ ₹20,000. 6 ತಿಂಗಳ ತುರ್ತು ನಿಧಿ ಎಷ್ಟು?', ['₹1,20,000', '₹20,000', '₹60,000'], '₹20,000 × 6 ತಿಂಗಳು = ₹1,20,000.'],
    ['ಒಂದು ವರ್ಷ ಪ್ರತಿದಿನ ₹100 ಉಳಿಸಿದರೆ ಸುಮಾರು…', ['₹36,500', '₹3,650', '₹10,000'], '₹100 × 365 ದಿನ = ₹36,500. ದಿನದ ಸಣ್ಣ ಉಳಿತಾಯ ದೊಡ್ಡದಾಗುತ್ತದೆ.'],
    ['ಉಳಿತಾಯಕ್ಕೆ ಹೆಚ್ಚು ಸಹಾಯ ಮಾಡುವ ಅಭ್ಯಾಸ ಯಾವುದು?', ['ಸಂಬಳದ ದಿನ ಉಳಿತಾಯ ಖಾತೆಗೆ ತಾನಾಗಿಯೇ ಹಣ ವರ್ಗಾವಣೆ', 'ಎಲ್ಲಾ ಹಣವನ್ನು ಪರ್ಸ್‌ನಲ್ಲೇ ಇಡುವುದು', 'ನಾಣ್ಯಗಳನ್ನು ಮಾತ್ರ ಉಳಿಸುವುದು'], 'ಉಳಿತಾಯ ತಾನಾಗಿಯೇ ಆದರೆ ನೆನಪಿಡುವ ಅಥವಾ ಖರ್ಚಿನ ಆಸೆ ತಡೆಯುವ ಕಷ್ಟವಿಲ್ಲ.']
  ] },
  safe: { n: 'ಸುರಕ್ಷಿತ ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು UPI', tip: 'OTP ಅಥವಾ UPI PIN ಯಾರಿಗೂ ಹೇಳಬೇಡಿ. ಹಣ ಪಡೆಯಲು PIN ಬೇಕಿಲ್ಲ. ಆನ್‌ಲೈನ್ ಮೋಸಕ್ಕೆ 1930 ಗೆ ಕರೆ ಮಾಡಿ.', q: [
    ['UPI ಯಲ್ಲಿ ಹಣ ಪಡೆಯಲು UPI PIN ಹಾಕಬೇಕೇ?', ['ಬೇಡ, PIN ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ', 'ಹೌದು, ಯಾವಾಗಲೂ', 'ದೊಡ್ಡ ಮೊತ್ತಕ್ಕೆ ಮಾತ್ರ'], 'ಹಣ "ಪಡೆಯಲು" PIN ಹಾಕಿ ಎಂದು ಯಾರಾದರೂ ಹೇಳಿದರೆ ಅದು ಮೋಸ. PIN ಹಣ ಹೊರಗೆ ಕಳುಹಿಸಲು ಮಾತ್ರ.'],
    ['"ಬ್ಯಾಂಕಿನಿಂದ" ಎಂದು ಕರೆ ಬಂದು OTP ಕೇಳುತ್ತಾರೆ. ಏನು ಮಾಡುತ್ತೀರಿ?', ['ಹೇಳುವುದೇ ಇಲ್ಲ; ಕರೆ ಕಟ್ ಮಾಡಿ, ಕಾರ್ಡ್ ಅಥವಾ ಪಾಸ್‌ಬುಕ್‌ನಲ್ಲಿರುವ ನಂಬರ್‌ಗೆ ಕರೆ ಮಾಡುತ್ತೇನೆ', 'ಬೇಗ ಹೇಳುತ್ತೇನೆ', 'ಅರ್ಧ ಮಾತ್ರ ಹೇಳುತ್ತೇನೆ'], 'ಬ್ಯಾಂಕ್ ಎಂದಿಗೂ OTP, PIN ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಕೇಳುವುದಿಲ್ಲ. ಕೇಳುವವರು ಕದಿಯಲು ನೋಡುತ್ತಿದ್ದಾರೆ.'],
    ['"ನಿಮಗೆ ಬಹುಮಾನ ಬಂದಿದೆ, ಪಡೆಯಲು ₹500 ಶುಲ್ಕ ಕಟ್ಟಿ" ಎಂಬ ಸಂದೇಶ ಬಂದಿದೆ. ಇದು…', ['ಹೆಚ್ಚಾಗಿ ಮೋಸ', 'ಅದೃಷ್ಟದ ದಿನ', 'ಬ್ಯಾಂಕಿನ ಸಾಮಾನ್ಯ ನಿಯಮ'], 'ನಿಜವಾದ ಬಹುಮಾನಕ್ಕೆ ಮೊದಲು ಹಣ ಕಟ್ಟಬೇಕಿಲ್ಲ. ಅಂತಹ ಸಂದೇಶ ಅಳಿಸಿ, ಲಿಂಕ್ ಒತ್ತಬೇಡಿ.'],
    ['ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಹಣ ಕಳುವಾಗಿದೆ. ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆ ಯಾವುದು?', ['1930', '100', '1098'], 'ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ, ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ದೂರು ನೀಡಿ. ಬೇಗ ಕರೆ ಮಾಡಿದರೆ ಹಣ ತಡೆಯುವ ಸಾಧ್ಯತೆ ಹೆಚ್ಚು.'],
    ['ರೀಫಂಡ್‌ಗೆ "ಸಹಾಯ" ಮಾಡಲು ಸ್ಕ್ರೀನ್ ಹಂಚುವ ಆಪ್ ಹಾಕಿ ಎಂದು ಕರೆ ಮಾಡಿದವರು ಹೇಳುತ್ತಾರೆ. ನೀವು…', ['ನಿರಾಕರಿಸಬೇಕು: ಅವರು ನಿಮ್ಮ PIN, OTP ನೋಡಬಹುದು', 'ಆಪ್ ಹಾಕಬೇಕು', 'ಹಾಕಿ ನಂತರ ತೆಗೆಯಬೇಕು'], 'ಸ್ಕ್ರೀನ್ ಹಂಚುವ ಆಪ್‌ಗಳಿಂದ ಅಪರಿಚಿತರು ನಿಮ್ಮ ಫೋನಿನ ಎಲ್ಲವನ್ನೂ, OTP ಸಹ, ನೋಡಬಹುದು. ಕರೆ ಮಾಡಿದವರ ಮಾತಿಗೆ ಎಂದೂ ಹಾಕಬೇಡಿ.']
  ] },
  interest: { n: 'ಬಡ್ಡಿ', tip: 'ಉಳಿತಾಯದಲ್ಲಿ ಬಡ್ಡಿ ನಿಮಗೆ ಲಾಭ, ಸಾಲದಲ್ಲಿ ಖರ್ಚು. ಚಕ್ರಬಡ್ಡಿ ಹೆಚ್ಚು ಕಾಲ ಇಟ್ಟಷ್ಟೂ ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತದೆ.', q: [
    ['₹1,000 ಅನ್ನು 10% ಸರಳ ಬಡ್ಡಿಗೆ 1 ವರ್ಷ ಇಟ್ಟರೆ ಎಷ್ಟು ವಾಪಸ್ ಬರುತ್ತದೆ?', ['₹1,100', '₹1,010', '₹2,000'], '₹1,000 ರ 10% = ₹100 ಬಡ್ಡಿ. ₹1,000 + ₹100 = ₹1,100.'],
    ['ಬಡ್ಡಿ ಎಂದರೇನು?', ['ಹಣ ಬಳಸಿದ್ದಕ್ಕೆ ಹೆಚ್ಚುವರಿ ಹಣ: ಉಳಿತಾಯದಲ್ಲಿ ಸಿಗುತ್ತದೆ, ಸಾಲದಲ್ಲಿ ಕಟ್ಟಬೇಕು', 'ಖಾತೆ ತೆರೆಯುವ ಶುಲ್ಕ', 'ಒಂದು ರೀತಿಯ ತೆರಿಗೆ'], 'ಠೇವಣಿಗೆ ಬ್ಯಾಂಕ್ ನಿಮಗೆ ಬಡ್ಡಿ ಕೊಡುತ್ತದೆ, ಸಾಲಕ್ಕೆ ನಿಮ್ಮಿಂದ ಬಡ್ಡಿ ಪಡೆಯುತ್ತದೆ.'],
    ['₹10,000 ಅನ್ನು ವರ್ಷಕ್ಕೆ 10% ಚಕ್ರಬಡ್ಡಿಗೆ ಇಟ್ಟರೆ 2 ವರ್ಷದ ನಂತರ ಎಷ್ಟಾಗುತ್ತದೆ?', ['₹12,100', '₹12,000', '₹11,000'], '1ನೇ ವರ್ಷ: ₹11,000. 2ನೇ ವರ್ಷ: ₹11,000 ರ 10% = ₹1,100 ಹೆಚ್ಚು, ಅಂದರೆ ₹12,100.'],
    ['"ಚಕ್ರಬಡ್ಡಿ" ಎಂದರೇನು?', ['ಬಡ್ಡಿಗೂ ಬಡ್ಡಿ ಸಿಗುವುದು', 'ಮೊದಲ ಮೊತ್ತಕ್ಕೆ ಮಾತ್ರ ಬಡ್ಡಿ', 'ಬಡ್ಡಿಯೇ ಇಲ್ಲ'], 'ಪ್ರತಿ ವರ್ಷದ ಬಡ್ಡಿ ಮೊತ್ತಕ್ಕೆ ಸೇರುತ್ತದೆ, ಮುಂದಿನ ವರ್ಷ ದೊಡ್ಡ ಮೊತ್ತಕ್ಕೆ ಬಡ್ಡಿ ಸಿಗುತ್ತದೆ.'],
    ['72 ರ ನಿಯಮ: ವರ್ಷಕ್ಕೆ 8% ಆದರೆ ಹಣ ಸುಮಾರು ಎಷ್ಟು ವರ್ಷದಲ್ಲಿ ಎರಡರಷ್ಟು?', ['9 ವರ್ಷ', '4 ವರ್ಷ', '20 ವರ್ಷ'], '72 ÷ 8 = 9. ಹಣ ಎರಡರಷ್ಟಾಗಲು ಎಷ್ಟು ವರ್ಷ ಎಂದು ತಿಳಿಯಲು 72 ಅನ್ನು ವಾರ್ಷಿಕ ದರದಿಂದ ಭಾಗಿಸಿ.']
  ] },
  loan: { n: 'ಸಾಲ ಮತ್ತು EMI', tip: 'ಎಲ್ಲಾ EMI ಸೇರಿ ಆದಾಯದ ಸುಮಾರು ಮೂರನೇ ಒಂದು ಭಾಗಕ್ಕಿಂತ ಕಡಿಮೆ ಇರಲಿ. ಬ್ಯಾಂಕ್ ಅಥವಾ RBI ನೋಂದಾಯಿತ ಸಾಲದಾತರಿಂದ ಮಾತ್ರ ಸಾಲ ಪಡೆಯಿರಿ.', q: [
    ['EMI ಎಂದರೇನು?', ['ಸಾಲ ತೀರಿಸಲು ಪ್ರತಿ ತಿಂಗಳು ಕಟ್ಟುವ ಒಂದೇ ಮೊತ್ತ', 'ಬ್ಯಾಂಕಿನಿಂದ ಬೋನಸ್', 'ಒಂದು ರೀತಿಯ ವಿಮೆ'], 'EMI = ಸಮಾನ ಮಾಸಿಕ ಕಂತು. ಪ್ರತಿ EMI ಯಲ್ಲಿ ಸ್ವಲ್ಪ ಸಾಲ, ಸ್ವಲ್ಪ ಬಡ್ಡಿ ತೀರುತ್ತದೆ.'],
    ['ಹೆಚ್ಚು ವರ್ಷದ ಸಾಲ ಎಂದರೆ ಸಾಮಾನ್ಯವಾಗಿ…', ['ಸಣ್ಣ EMI, ಆದರೆ ಒಟ್ಟು ಬಡ್ಡಿ ಹೆಚ್ಚು', 'ಸಣ್ಣ EMI, ಬಡ್ಡಿಯೂ ಕಡಿಮೆ', 'ದೊಡ್ಡ EMI'], 'ಸಾಲವನ್ನು ಹೆಚ್ಚು ವರ್ಷಕ್ಕೆ ಹಂಚಿದರೆ EMI ಕಡಿಮೆ, ಆದರೆ ಹೆಚ್ಚು ವರ್ಷ ಬಡ್ಡಿ ಕಟ್ಟಬೇಕು.'],
    ['ಎಲ್ಲಾ EMI ಸೇರಿ ಸಾಮಾನ್ಯವಾಗಿ ಇದಕ್ಕಿಂತ ಕಡಿಮೆ ಇರಬೇಕು…', ['ತಿಂಗಳ ಆದಾಯದ ಮೂರನೇ ಒಂದು ಭಾಗ (30–40%)', 'ಆದಾಯದ 80%', 'ಯಾವ ಮಿತಿಯೂ ಇಲ್ಲ'], 'EMI ಗಳು ಆದಾಯದ ಹೆಚ್ಚು ಭಾಗ ತೆಗೆದುಕೊಂಡರೆ ಮನೆ ಖರ್ಚು ಮತ್ತು ಉಳಿತಾಯಕ್ಕೆ ಕಡಿಮೆ ಉಳಿಯುತ್ತದೆ.'],
    ['ಮನೆ ಸಾಲಕ್ಕೆ ಸ್ವಲ್ಪ ಹೆಚ್ಚುವರಿ ಹಣ (ಮುಂಗಡ ಪಾವತಿ) ಕಟ್ಟಿದರೆ ಸಾಮಾನ್ಯವಾಗಿ…', ['ಒಟ್ಟು ಬಡ್ಡಿ ಕಡಿಮೆ, ಸಾಲ ಬೇಗ ಮುಗಿಯುತ್ತದೆ', 'ಬಡ್ಡಿ ಹೆಚ್ಚುತ್ತದೆ', 'ಏನೂ ಬದಲಾಗುವುದಿಲ್ಲ'], 'ಹೆಚ್ಚುವರಿ ಹಣ ಬಾಕಿ ಸಾಲ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಬಡ್ಡಿ ಕಡಿಮೆ. ಮುಂಗಡ ಪಾವತಿ ನಿಯಮಗಳನ್ನು ನಿಮ್ಮ ಬ್ಯಾಂಕಿನಲ್ಲಿ ಕೇಳಿ.'],
    ['ಒಂದು ಸಾಲದ ಆಪ್ ಯಾವ ಪರಿಶೀಲನೆಯೂ ಇಲ್ಲದೆ 5 ನಿಮಿಷದಲ್ಲಿ ಹಣ ಕೊಡುತ್ತದೆ, ಆದರೆ ನಿಮ್ಮ ಕಾಂಟ್ಯಾಕ್ಟ್ ಮತ್ತು ಫೋಟೋ ಕೇಳುತ್ತದೆ. ಇದು…', ['ಎಚ್ಚರಿಕೆಯ ಸೂಚನೆ: ಬ್ಯಾಂಕ್ ಅಥವಾ RBI ನೋಂದಾಯಿತ ಸಾಲದಾತರಿಂದ ಮಾತ್ರ ಪಡೆಯಿರಿ', 'ತುಂಬಾ ಸುರಕ್ಷಿತ', 'ಎಲ್ಲಾ ಸಾಲಗಳಿಗೂ ಸಾಮಾನ್ಯ'], 'ಅನೇಕ ಅಕ್ರಮ ಸಾಲದ ಆಪ್‌ಗಳು ಕಾಂಟ್ಯಾಕ್ಟ್ ಮತ್ತು ಫೋಟೋ ಬಳಸಿ ಜನರನ್ನು ಬೆದರಿಸುತ್ತವೆ. ಸಾಲದಾತ RBI ಯಲ್ಲಿ ನೋಂದಾಯಿತರೇ ಎಂದು ನೋಡಿ.']
  ] },
  card: { n: 'ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಮತ್ತು ಸ್ಕೋರ್', tip: 'ಕಾರ್ಡ್ ಬಿಲ್ ಪೂರ್ತಿ ಕೊನೆಯ ದಿನದೊಳಗೆ ಕಟ್ಟಿ, ಪ್ರತಿ EMI ಸಮಯಕ್ಕೆ ಕಟ್ಟಿ — ಆಗ ಕ್ರೆಡಿಟ್ ಸ್ಕೋರ್ ಚೆನ್ನಾಗಿರುತ್ತದೆ.', q: [
    ['ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್‌ನಲ್ಲಿ "ಕನಿಷ್ಠ ಬಾಕಿ" ಮಾತ್ರ ಕಟ್ಟಿದರೆ…', ['ಉಳಿದ ಹಣಕ್ಕೆ ಬಡ್ಡಿ ಬೀಳುತ್ತದೆ, ಹೆಚ್ಚಾಗಿ ವರ್ಷಕ್ಕೆ 36–45%', 'ಬಡ್ಡಿ ಇಲ್ಲ', 'ಉಳಿದದ್ದನ್ನು ಬ್ಯಾಂಕ್ ಮನ್ನಾ ಮಾಡುತ್ತದೆ'], 'ಕಾರ್ಡ್ ಬಡ್ಡಿ ಅತ್ಯಂತ ದುಬಾರಿ ಸಾಲಗಳಲ್ಲಿ ಒಂದು. ಕನಿಷ್ಠ ಮಾತ್ರ ಕಟ್ಟಿದರೆ ಬಿಲ್ ಬೇಗ ಬೆಳೆಯುತ್ತದೆ.'],
    ['ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್‌ನ ಬಡ್ಡಿ ಇಲ್ಲದ ಅವಧಿ ಯಾವಾಗ ಮಾತ್ರ ಸಿಗುತ್ತದೆ?', ['ಪೂರ್ತಿ ಬಿಲ್ ಕೊನೆಯ ದಿನದೊಳಗೆ ಕಟ್ಟಿದಾಗ', 'ಕನಿಷ್ಠ ಬಾಕಿ ಕಟ್ಟಿದಾಗ', 'ಕೆಲವು ದಿನ ತಡವಾಗಿ ಕಟ್ಟಿದಾಗ'], 'ಪೂರ್ತಿ ಬಿಲ್ ಕಟ್ಟದಿದ್ದರೆ ಬಡ್ಡಿ ಬೀಳುತ್ತದೆ, ಬಡ್ಡಿ ಇಲ್ಲದ ಅವಧಿ ಹೋಗುತ್ತದೆ.'],
    ['ಕ್ರೆಡಿಟ್ ಸ್ಕೋರ್ (CIBIL ನಂತಹ) 300 ರಿಂದ 900. 750 ಅಥವಾ ಹೆಚ್ಚು ಎಂದರೆ ಸಾಮಾನ್ಯವಾಗಿ…', ['ಚೆನ್ನಾಗಿದೆ', 'ಕೆಟ್ಟದು', 'ನೀವು ಕೊಡಬೇಕಾದ ಹಣ'], 'ಹೆಚ್ಚು ಸ್ಕೋರ್ ಎಂದರೆ ನೀವು ಸಮಯಕ್ಕೆ ಕಟ್ಟುತ್ತೀರಿ. ಸಾಲ ಸುಲಭವಾಗಿ, ಕಡಿಮೆ ಬಡ್ಡಿಗೆ ಸಿಗುತ್ತದೆ.'],
    ['ಕ್ರೆಡಿಟ್ ಸ್ಕೋರ್‌ಗೆ ಹೆಚ್ಚು ಸಹಾಯ ಮಾಡುವುದು ಯಾವುದು?', ['ಪ್ರತಿ EMI ಮತ್ತು ಕಾರ್ಡ್ ಬಿಲ್ ಸಮಯಕ್ಕೆ ಕಟ್ಟುವುದು', 'ಒಟ್ಟಿಗೆ ಹಲವು ಸಾಲಕ್ಕೆ ಅರ್ಜಿ ಹಾಕುವುದು', 'ಎಲ್ಲಾ ಬ್ಯಾಂಕ್ ಖಾತೆ ಮುಚ್ಚುವುದು'], 'ಸಮಯಕ್ಕೆ ಕಟ್ಟುವುದೇ ಮುಖ್ಯ. ಒಟ್ಟಿಗೆ ಹಲವು ಸಾಲದ ಅರ್ಜಿಗಳು ಸ್ಕೋರ್ ಇಳಿಸಬಹುದು.'],
    ['ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್‌ನಿಂದ ATM ನಲ್ಲಿ ನಗದು ತೆಗೆದರೆ…', ['ಶುಲ್ಕ ಇದೆ, ಮೊದಲ ದಿನದಿಂದಲೇ ಬಡ್ಡಿ', 'ಉಚಿತ', 'ಡೆಬಿಟ್ ಕಾರ್ಡ್‌ನಂತೆಯೇ'], 'ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ನಗದಿಗೆ ಬಡ್ಡಿ ಇಲ್ಲದ ಅವಧಿ ಇಲ್ಲ. ನಿಜವಾದ ತುರ್ತಿನಲ್ಲಿ ಮಾತ್ರ ಬಳಸಿ.']
  ] },
  price: { n: 'ಬೆಲೆ ಏರಿಕೆ (ಹಣದುಬ್ಬರ)', tip: 'ಬೆಲೆಗಳು ಪ್ರತಿ ವರ್ಷ ಏರುತ್ತವೆ. ಉಳಿತಾಯ ಬೆಲೆಗಿಂತ ವೇಗವಾಗಿ ಬೆಳೆಯಬೇಕು; ಮನೆಯಲ್ಲಿ ದೊಡ್ಡ ಮೊತ್ತದ ನಗದು ಇಡಬೇಡಿ.', q: [
    ['ಹಣದುಬ್ಬರ ಎಂದರೇನು?', ['ಕಾಲ ಕಳೆದಂತೆ ವಸ್ತುಗಳ ಬೆಲೆ ಏರುವುದು', 'ಬೆಲೆ ಇಳಿಯುವುದು', 'ಸಂಬಳ ಏರುವುದು'], 'ಹಣದುಬ್ಬರ ಎಂದರೆ ಇಂದಿನ ₹100 ಮುಂದಿನ ವರ್ಷ ಕಡಿಮೆ ವಸ್ತು ಕೊಳ್ಳುತ್ತದೆ.'],
    ['ಬೆಲೆ ವರ್ಷಕ್ಕೆ 6% ಏರುತ್ತದೆ, ಉಳಿತಾಯಕ್ಕೆ 4% ಸಿಗುತ್ತದೆ. ನಿಮ್ಮ ಹಣದ ಕೊಳ್ಳುವ ಶಕ್ತಿ…', ['ಕಡಿಮೆಯಾಗುತ್ತದೆ', 'ಹೆಚ್ಚಾಗುತ್ತದೆ', 'ಅಷ್ಟೇ ಇರುತ್ತದೆ'], 'ಹಣ 4% ಬೆಳೆಯುತ್ತದೆ ಆದರೆ ಬೆಲೆ 6% ಏರುತ್ತದೆ; ಪ್ರತಿ ವರ್ಷ ಸ್ವಲ್ಪ ಕಡಿಮೆ ಕೊಳ್ಳಬಹುದು.'],
    ['ಒಂದು ವಸ್ತು ಇಂದು ₹100. 10% ಬೆಲೆ ಏರಿಕೆಯಾದರೆ ಮುಂದಿನ ವರ್ಷ…', ['₹110', '₹100', '₹90'], '₹100 ರ 10% = ₹10, ಆದ್ದರಿಂದ ₹100 + ₹10 = ₹110.'],
    ['ಮನೆಯಲ್ಲಿ ಹಲವು ವರ್ಷ ದೊಡ್ಡ ಮೊತ್ತದ ನಗದು ಇಟ್ಟರೆ…', ['ಬೆಲೆ ಏರಿಕೆಯಿಂದ ಮೌಲ್ಯ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ, ಕಳ್ಳತನವೂ ಆಗಬಹುದು', 'ಹಣ ಬೆಳೆಯುತ್ತದೆ', 'ಉಳಿಸುವ ಅತ್ಯುತ್ತಮ ದಾರಿ'], 'ನಗದಿಗೆ ಏನೂ ಸಿಗುವುದಿಲ್ಲ, ಬೆಲೆ ಏರುತ್ತಲೇ ಇರುತ್ತದೆ. ಬ್ಯಾಂಕ್ ಠೇವಣಿಗೆ ಕಡೇ ಪಕ್ಷ ಬಡ್ಡಿಯಾದರೂ ಸಿಗುತ್ತದೆ, ಸುರಕ್ಷಿತವೂ ಹೌದು.'],
    ['ವರ್ಷಕ್ಕೆ ಸುಮಾರು 6% ಬೆಲೆ ಏರಿಕೆಯಾದರೆ ಬೆಲೆಗಳು ಸುಮಾರು ಎಷ್ಟು ವರ್ಷದಲ್ಲಿ ಎರಡರಷ್ಟು?', ['12 ವರ್ಷ', '6 ವರ್ಷ', '30 ವರ್ಷ'], '72 ರ ನಿಯಮ: 72 ÷ 6 = 12 ವರ್ಷ. ಓದಿನಂತಹ ದೊಡ್ಡ ಖರ್ಚುಗಳನ್ನು ಇದನ್ನು ನೆನಪಿಟ್ಟು ಯೋಜಿಸಿ.']
  ] },
  deposit: { n: 'FD, RD ಮತ್ತು ಠೇವಣಿ', tip: 'FD = ಒಮ್ಮೆ ಒಂದು ಮೊತ್ತ, RD = ಪ್ರತಿ ತಿಂಗಳು ಒಂದೇ ಮೊತ್ತ. ಎರಡೂ ಸುರಕ್ಷಿತ, ನಿಗದಿತ ಬಡ್ಡಿ ಕೊಡುತ್ತವೆ.', q: [
    ['RD (ಆವರ್ತಕ ಠೇವಣಿ) ಯಲ್ಲಿ ನೀವು…', ['ಪ್ರತಿ ತಿಂಗಳು ಒಂದೇ ಮೊತ್ತ ಕಟ್ಟುತ್ತೀರಿ', 'ಒಮ್ಮೆ ದೊಡ್ಡ ಮೊತ್ತ ಇಡುತ್ತೀರಿ', 'ಪ್ರತಿ ತಿಂಗಳು ಸಾಲ ಪಡೆಯುತ್ತೀರಿ'], 'RD ಉಳಿತಾಯದ ಅಭ್ಯಾಸ ಬೆಳೆಸುತ್ತದೆ: ನಿಗದಿತ ಅವಧಿಗೆ ಪ್ರತಿ ತಿಂಗಳು ಒಂದೇ ಮೊತ್ತ, ನಿಗದಿತ ಬಡ್ಡಿ.'],
    ['FD (ನಿಶ್ಚಿತ ಠೇವಣಿ) ಯಲ್ಲಿ ನೀವು…', ['ಒಮ್ಮೆ ಒಂದು ಮೊತ್ತವನ್ನು ನಿಗದಿತ ಅವಧಿಗೆ, ನಿಗದಿತ ದರಕ್ಕೆ ಇಡುತ್ತೀರಿ', 'ಪ್ರತಿ ತಿಂಗಳು ಸಣ್ಣ ಮೊತ್ತ ಕಟ್ಟುತ್ತೀರಿ', 'ಯಾವಾಗ ಬೇಕಾದರೂ ನಿಯಮವಿಲ್ಲದೆ ತೆಗೆಯುತ್ತೀರಿ'], 'FD ಒಂದು ಮೊತ್ತವನ್ನು ಆರಿಸಿದ ಅವಧಿಗೆ ಇಡುತ್ತದೆ. ತೆರೆಯುವಾಗಲೇ ಬಡ್ಡಿ ದರ ನಿಗದಿ.'],
    ['FD ಯನ್ನು ಅವಧಿಗೆ ಮೊದಲೇ ಮುರಿದರೆ ಸಾಮಾನ್ಯವಾಗಿ…', ['ಸ್ವಲ್ಪ ಕಡಿಮೆ ಬಡ್ಡಿ (ಸಣ್ಣ ದಂಡ)', 'ಬೋನಸ್', 'ಎಂದಿಗೂ ಮುರಿಯಲು ಆಗುವುದಿಲ್ಲ'], 'ಹೆಚ್ಚಿನ FD ಗಳನ್ನು ಬೇಗ ಮುರಿಯಬಹುದು, ಆದರೆ ಬ್ಯಾಂಕ್ ಸ್ವಲ್ಪ ಕಡಿಮೆ ಬಡ್ಡಿ ಕೊಡುತ್ತದೆ. ನಿಮ್ಮ ಬ್ಯಾಂಕಿನ ನಿಯಮ ನೋಡಿ.'],
    ['ಭಾರತದಲ್ಲಿ ಬ್ಯಾಂಕ್ ಉಳಿತಾಯ ಖಾತೆ ಅಥವಾ FD ಯಲ್ಲಿರುವ ಹಣಕ್ಕೆ ವಿಮೆ ಇದೆಯೇ?', ['ಹೌದು, ಪ್ರತಿ ಬ್ಯಾಂಕಿನಲ್ಲಿ ಪ್ರತಿ ವ್ಯಕ್ತಿಗೆ ಒಂದು ಮಿತಿಯವರೆಗೆ (DICGC)', 'ಇಲ್ಲ, ಎಂದೂ ಇಲ್ಲ', 'ಹೌದು, ಮಿತಿಯಿಲ್ಲದೆ ಎಷ್ಟಾದರೂ'], 'DICGC ಪ್ರತಿ ಬ್ಯಾಂಕಿನಲ್ಲಿ ಪ್ರತಿ ವ್ಯಕ್ತಿಯ ಠೇವಣಿಗೆ ಒಂದು ಮಿತಿಯವರೆಗೆ ವಿಮೆ ಕೊಡುತ್ತದೆ. ಈಗಿನ ಮಿತಿಯನ್ನು dicgc.org.in ನಲ್ಲಿ ನೋಡಿ.'],
    ['FD ಯಿಂದ ಬಂದ ಬಡ್ಡಿ…', ['ನಿಮ್ಮ ಆದಾಯಕ್ಕೆ ಸೇರುತ್ತದೆ, ನಿಮ್ಮ ಸ್ಲ್ಯಾಬ್ ಪ್ರಕಾರ ತೆರಿಗೆ', 'ಯಾವಾಗಲೂ ತೆರಿಗೆ ಇಲ್ಲ', 'ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಮಾತ್ರ ತೆರಿಗೆ'], 'FD ಬಡ್ಡಿ ತೆರಿಗೆಗೆ ಒಳಪಡುವ ಆದಾಯ. ಬ್ಯಾಂಕ್ TDS ಕಡಿತ ಮಾಡಬಹುದು; ಒಟ್ಟು ಆದಾಯ ತೆರಿಗೆ ಮಿತಿಗಿಂತ ಕಡಿಮೆ ಇದ್ದರೆ ಫಾರ್ಮ್ 15G/15H ಸಹಾಯ ಮಾಡುತ್ತದೆ.']
  ] },
  fund: { n: 'SIP ಮತ್ತು ಮ್ಯೂಚುವಲ್ ಫಂಡ್', tip: 'ಮ್ಯೂಚುವಲ್ ಫಂಡ್‌ಗಳು ಏರಿಳಿಯುತ್ತವೆ. ಬೇಗ ಶುರು ಮಾಡಿ, ಹೆಚ್ಚು ಕಾಲ ಇಡಿ, ನೋಂದಾಯಿತರ ಮೂಲಕ ಮಾತ್ರ ಕೊಳ್ಳಿ. ಇದು ಕಲಿಕೆ, ಸಲಹೆ ಅಲ್ಲ.', q: [
    ['SIP ಎಂದರೇನು?', ['ಮ್ಯೂಚುವಲ್ ಫಂಡ್‌ಗೆ ನಿಯಮಿತವಾಗಿ (ತಿಂಗಳಿಗೊಮ್ಮೆ) ಒಂದೇ ಮೊತ್ತ ಹಾಕುವುದು', 'ಒಂದು ರೀತಿಯ ಸಾಲ', 'ಒಂದು ರೀತಿಯ ವಿಮೆ'], 'SIP = ವ್ಯವಸ್ಥಿತ ಹೂಡಿಕೆ ಯೋಜನೆ. ಪ್ರತಿ ತಿಂಗಳು ಸಣ್ಣ ನಿಗದಿತ ಮೊತ್ತ ಫಂಡ್‌ಗೆ ಹೋಗುತ್ತದೆ.'],
    ['ಮ್ಯೂಚುವಲ್ ಫಂಡ್ ಲಾಭ…', ['ಖಚಿತವಲ್ಲ; ಏರಿಳಿಯುತ್ತದೆ', 'FD ಯಂತೆ ನಿಗದಿ', 'ಸರ್ಕಾರದ ಖಾತ್ರಿ ಇದೆ'], 'ಫಂಡ್ ಮೌಲ್ಯ ಮಾರುಕಟ್ಟೆಯ ಜೊತೆ ಬದಲಾಗುತ್ತದೆ. ಲಾಭದ ಭರವಸೆ ಇಲ್ಲ, ಮುಖ್ಯವಾಗಿ ಕಡಿಮೆ ಅವಧಿಯಲ್ಲಿ.'],
    ['SIP ಬೇಗ ಶುರು ಮಾಡುವುದು ಏಕೆ ಒಳ್ಳೆಯದು?', ['ಹಣ ಬೆಳೆಯಲು ಹೆಚ್ಚು ವರ್ಷಗಳು (ಚಕ್ರಬಡ್ಡಿ ಪರಿಣಾಮ)', 'ಯಾವಾಗಲೂ ತೆರಿಗೆ ಉಳಿತಾಯ', 'ಲಾಭ ಖಚಿತ'], 'ಸಮಯವೇ ದೊಡ್ಡ ಸಹಾಯ. ಅದೇ ತಿಂಗಳ ಮೊತ್ತ 10 ವರ್ಷ ಮೊದಲೇ ಶುರು ಮಾಡಿದರೆ ಬಹಳ ಹೆಚ್ಚು ಬೆಳೆಯಬಹುದು.'],
    ['ಹೂಡಿಕೆ ಮಾಡುವ ಮೊದಲು ಮಾರುವವರು ಹೇಗಿರಬೇಕು ಎಂದು ನೋಡಿ…', ['ನೋಂದಾಯಿತರು (AMFI ವಿತರಕರು ಅಥವಾ SEBI ನೋಂದಾಯಿತ ಸಲಹೆಗಾರರು)', 'ಸ್ನೇಹಪರರು, ವಿನಯವಂತರು', 'WhatsApp ನಲ್ಲಿ ಪ್ರಸಿದ್ಧರು'], 'ನೋಂದಾಯಿತರು ನಿಯಮ ಪಾಲಿಸಬೇಕು, ಅವರ ಬಗ್ಗೆ ದೂರು ಕೊಡಬಹುದು. ಹೆಸರುಗಳನ್ನು AMFI ಮತ್ತು SEBI ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ನೋಡಬಹುದು.'],
    ['"1 ವರ್ಷದಲ್ಲಿ ಹಣ ಡಬಲ್, ಯಾವ ಅಪಾಯವೂ ಇಲ್ಲ" ಎಂದು ಯಾರೋ ಭರವಸೆ ಕೊಡುತ್ತಾರೆ. ಇದು…', ['ಎಚ್ಚರಿಕೆಯ ಗುರುತು: ಹೆಚ್ಚು ಲಾಭದ ಜೊತೆ ಯಾವಾಗಲೂ ಅಪಾಯ ಇರುತ್ತದೆ', 'ಅದ್ಭುತ ಯೋಜನೆ', 'ಸಾಮಾನ್ಯ'], 'ಯಾವ ನಿಜವಾದ ಹೂಡಿಕೆಯೂ ಅಪಾಯವಿಲ್ಲದೆ ಒಂದು ವರ್ಷದಲ್ಲಿ ಹಣ ಡಬಲ್ ಮಾಡುವುದಿಲ್ಲ. ಇಂತಹ ಭರವಸೆಗಳು ಹೆಚ್ಚಾಗಿ ಮೋಸ.']
  ] },
  insure: { n: 'ವಿಮೆ', tip: 'ಮನೆಯ ಎಲ್ಲರಿಗೂ ಆರೋಗ್ಯ ವಿಮೆ, ದುಡಿಯುವವರಿಗೆ ಜೀವ ವಿಮೆ ಕುಟುಂಬವನ್ನು ಹೆಚ್ಚು ಕಾಪಾಡುತ್ತದೆ. ಕೊಳ್ಳುವಾಗ ಯಾವಾಗಲೂ ಸತ್ಯ ಹೇಳಿ.', q: [
    ['ಆರೋಗ್ಯ ವಿಮೆ ಯಾವುದಕ್ಕೆ ಹಣ ಕೊಡಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ?', ['ಆಸ್ಪತ್ರೆ ಬಿಲ್', 'ಶಾಪಿಂಗ್', 'ಶಾಲೆ ಶುಲ್ಕ'], 'ಆಸ್ಪತ್ರೆ ವಾಸ ಲಕ್ಷಗಟ್ಟಲೆ ಖರ್ಚು ಆಗಬಹುದು. ಆರೋಗ್ಯ ವಿಮೆ ಅದರ ದೊಡ್ಡ ಭಾಗ ಕಟ್ಟುತ್ತದೆ.'],
    ['ಟರ್ಮ್ ಜೀವ ವಿಮೆಯ ಉದ್ದೇಶ…', ['ದುಡಿಯುವವರು ತೀರಿಹೋದರೆ ಕುಟುಂಬಕ್ಕೆ ಹಣ ಸಿಗುವುದು', 'FD ಯಂತೆ ಲಾಭ ಕೊಡುವುದು', 'ಆಸ್ಪತ್ರೆ ಬಿಲ್ ಕಟ್ಟುವುದು'], 'ಟರ್ಮ್ ವಿಮೆ ಕೇವಲ ರಕ್ಷಣೆ: ಸಣ್ಣ ವಾರ್ಷಿಕ ಕಂತಿಗೆ ದೊಡ್ಡ ಮೊತ್ತದ ರಕ್ಷಣೆ, ಕುಟುಂಬ ನಿಭಾಯಿಸಲು.'],
    ['ನಾಮಿನಿ ಎಂದರೆ…', ['ಪಾಲಿಸಿದಾರರು ಅಥವಾ ಖಾತೆದಾರರು ತೀರಿಹೋದರೆ ಹಣ ಪಡೆಯುವ ವ್ಯಕ್ತಿ', 'ವಿಮಾ ಏಜೆಂಟ್', 'ಬ್ಯಾಂಕ್ ಮ್ಯಾನೇಜರ್'], 'ಯಾವಾಗಲೂ ನಾಮಿನಿ ಸೇರಿಸಿ, ಆಗ ಕುಟುಂಬಕ್ಕೆ ದೀರ್ಘ ಕಾಗದಪತ್ರಗಳಿಲ್ಲದೆ ಹಣ ಸಿಗುತ್ತದೆ.'],
    ['ವಿಮೆ ಕೊಳ್ಳುವಾಗ ನೀವು…', ['ಆರೋಗ್ಯ ಮತ್ತು ಅಭ್ಯಾಸಗಳ ಬಗ್ಗೆ ಸತ್ಯ ಹೇಳಬೇಕು', 'ಕಡಿಮೆ ಕಟ್ಟಲು ಕಾಯಿಲೆ ಮುಚ್ಚಿಡಬೇಕು', 'ಓದದೆ ಎಲ್ಲವನ್ನೂ ಏಜೆಂಟ್ ತುಂಬಲು ಬಿಡಬೇಕು'], 'ವಿಷಯ ಮುಚ್ಚಿಟ್ಟರೆ, ಹೆಚ್ಚು ಬೇಕಾದ ಸಮಯದಲ್ಲೇ ಕಂಪನಿ ಕ್ಲೈಮ್ ತಿರಸ್ಕರಿಸಬಹುದು.'],
    ['ಆರೋಗ್ಯ ವಿಮೆಯಲ್ಲಿ "ಕಾಯುವ ಅವಧಿ" ಎಂದರೆ…', ['ಕೆಲವು ಕಾಯಿಲೆಗಳಿಗೆ ಕೊಂಡ ಮೇಲೆ ನಿಗದಿತ ಸಮಯದ ನಂತರವೇ ರಕ್ಷಣೆ', 'ಆಸ್ಪತ್ರೆ ಸಾಲಿನಲ್ಲಿ ಕಾಯುವುದು', 'ಕಂತು ತೆಗೆದುಕೊಳ್ಳುವ ಮೊದಲು ಬ್ಯಾಂಕ್ ಕಾಯುವುದು'], 'ಈಗಾಗಲೇ ಇರುವ ಕಾಯಿಲೆಗಳು ಮತ್ತು ಕೆಲವು ಚಿಕಿತ್ಸೆಗಳಿಗೆ ಕಾಯುವ ಅವಧಿಯ ನಂತರವೇ ರಕ್ಷಣೆ. ಕೊಳ್ಳುವ ಮೊದಲು ಓದಿ.']
  ] },
  govt: { n: 'ಸರ್ಕಾರಿ ಉಳಿತಾಯ ಯೋಜನೆಗಳು', tip: 'PPF, ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ, ಅಟಲ್ ಪಿಂಚಣಿಯಂತಹ ಅಂಚೆ ಕಚೇರಿ ಮತ್ತು ಬ್ಯಾಂಕ್ ಯೋಜನೆಗಳು ಸುರಕ್ಷಿತ, ದೀರ್ಘಾವಧಿ ಉಳಿತಾಯದ ದಾರಿಗಳು.', q: [
    ['ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ ಯೋಜನೆ ಯಾರಿಗಾಗಿ?', ['ಹೆಣ್ಣು ಮಗುವಿಗೆ', 'ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಮಾತ್ರ', 'ರೈತರಿಗೆ ಮಾತ್ರ'], '10 ವರ್ಷದೊಳಗಿನ ಮಗಳಿಗಾಗಿ ಪೋಷಕರು ತೆರೆಯಬಹುದು, ಅವಳ ಓದು ಮತ್ತು ಮದುವೆಗೆ ಉಳಿಸಲು.'],
    ['PPF ಖಾತೆ ಎಷ್ಟು ವರ್ಷ ನಡೆಯುತ್ತದೆ?', ['15 ವರ್ಷ (ನಂತರ ಪ್ರತಿ ಬಾರಿ 5 ವರ್ಷದಂತೆ ಮುಂದುವರಿಸಬಹುದು)', '1 ವರ್ಷ', '50 ವರ್ಷ'], 'PPF 15 ವರ್ಷದ ದೀರ್ಘಾವಧಿ ಉಳಿತಾಯ. ಸಣ್ಣ ವಾರ್ಷಿಕ ಠೇವಣಿಗಳು ಸುರಕ್ಷಿತವಾಗಿ ಬೆಳೆಯುತ್ತವೆ.'],
    ['ಅಟಲ್ ಪಿಂಚಣಿ ಯೋಜನೆ ಏನು ಕೊಡುತ್ತದೆ?', ['60 ವರ್ಷದ ನಂತರ ನಿಗದಿತ ಮಾಸಿಕ ಪಿಂಚಣಿ', 'ಉಚಿತ ಮನೆ', 'ಸಾಲ'], 'ದುಡಿಯುವಾಗ ಪ್ರತಿ ತಿಂಗಳು ಸಣ್ಣ ಮೊತ್ತ ಕಟ್ಟಿ, 60 ರ ನಂತರ ನಿಗದಿತ ಪಿಂಚಣಿ ಪಡೆಯುತ್ತೀರಿ.'],
    ['PPF ಅಥವಾ ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ ಖಾತೆ ಎಲ್ಲಿ ತೆರೆಯಬಹುದು?', ['ಅಂಚೆ ಕಚೇರಿ ಅಥವಾ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ', 'ಮೊಬೈಲ್ ಆಪ್‌ಗಳಲ್ಲಿ ಮಾತ್ರ', 'ಯಾವುದೇ ಅಂಗಡಿಯಲ್ಲಿ'], 'ಇವು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು, ಅಂಚೆ ಕಚೇರಿ ಮತ್ತು ಅಧಿಕೃತ ಬ್ಯಾಂಕ್‌ಗಳಲ್ಲಿ ತೆರೆಯುತ್ತಾರೆ.'],
    ['PPF ನಂತಹ ಸಣ್ಣ ಉಳಿತಾಯ ಯೋಜನೆಗಳ ಬಡ್ಡಿ ದರ…', ['ಪ್ರತಿ ಮೂರು ತಿಂಗಳಿಗೆ ಸರ್ಕಾರ ಪರಿಶೀಲಿಸುತ್ತದೆ', 'ಶಾಶ್ವತವಾಗಿ ನಿಗದಿ', 'ಪ್ರತಿ ಅಂಚೆ ಕಚೇರಿ ನಿರ್ಧರಿಸುತ್ತದೆ'], 'ಸರ್ಕಾರ ಪ್ರತಿ ಮೂರು ತಿಂಗಳಿಗೆ ಈ ದರಗಳನ್ನು ಘೋಷಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಬದಲಾಗಬಹುದು.']
  ] },
  docs: { n: 'ದಾಖಲೆಗಳು ಮತ್ತು ನಾಮಿನಿ', tip: 'ಎಲ್ಲೆಡೆ ನಾಮಿನಿ ಸೇರಿಸಿ, ಖಾತೆ ಮತ್ತು ಪಾಲಿಸಿಗಳ ಒಂದು ಪಟ್ಟಿ ಇಡಿ, ಅದು ಎಲ್ಲಿದೆ ಎಂದು ನಂಬಿಕೆಯ ಮನೆಯವರಿಗೆ ತಿಳಿಸಿ.', q: [
    ['ಬ್ಯಾಂಕ್ ಖಾತೆ ಮತ್ತು FD ಗೆ ನಾಮಿನಿ ಏಕೆ ಸೇರಿಸಬೇಕು?', ['ನಿಮಗೆ ಏನಾದರೂ ಆದರೆ ಕುಟುಂಬಕ್ಕೆ ಹಣ ಸುಲಭವಾಗಿ ಸಿಗಲು', 'ಹೆಚ್ಚು ಬಡ್ಡಿ ಪಡೆಯಲು', 'ಸಾಲ ಪಡೆಯಲು'], 'ನಾಮಿನಿ ಇಲ್ಲದಿದ್ದರೆ ಕುಟುಂಬಕ್ಕೆ ಹಣ ಪಡೆಯಲು ಅನೇಕ ಕಾಗದಪತ್ರ ಮತ್ತು ತಿಂಗಳುಗಳು ಬೇಕಾಗಬಹುದು.'],
    ['ಖಾತೆ ಮತ್ತು ಪಾಲಿಸಿಗಳ ವಿವರ ಎಲ್ಲಿ ಇಡಬೇಕು?', ['ಸುರಕ್ಷಿತವಾಗಿಟ್ಟ ಒಂದು ಪಟ್ಟಿಯಲ್ಲಿ, ನಂಬಿಕೆಯ ಮನೆಯವರಿಗೆ ಅದು ಎಲ್ಲಿದೆ ಎಂದು ಗೊತ್ತಿರಲಿ', 'ಎಲ್ಲೂ ಇಲ್ಲ, ನೆನಪಿನಲ್ಲಿ ಮಾತ್ರ', 'ಅಪರಿಚಿತರ ಬಳಿ'], 'ತುರ್ತಿನಲ್ಲಿ ಏನೇನು ಇದೆ, ಎಲ್ಲಿ ಸಿಗುತ್ತದೆ ಎಂದು ಕುಟುಂಬಕ್ಕೆ ಗೊತ್ತಿರಬೇಕು.'],
    ['KYC ಎಂದರೇನು?', ['KYC (ಬ್ಯಾಂಕ್ ತನ್ನ ಗ್ರಾಹಕರನ್ನು ತಿಳಿಯುವುದು): ನಿಮ್ಮ ಗುರುತು ಮತ್ತು ವಿಳಾಸವನ್ನು ಬ್ಯಾಂಕಿಗೆ ಸಾಬೀತು ಮಾಡುವುದು', 'ಒಂದು ರೀತಿಯ ಸಾಲ', 'ಒಂದು ತೆರಿಗೆ'], 'ಕಾನೂನಿನ ಪ್ರಕಾರ ಬ್ಯಾಂಕ್ ಮತ್ತು ಫಂಡ್‌ಗಳಿಗೆ KYC ಬೇಕು. KYC ಕಾಗದಗಳನ್ನು ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಅಥವಾ ಕಚೇರಿಗೆ ಮಾತ್ರ ಕೊಡಿ.'],
    ['ಸಾಮಾಜಿಕ ಮಾಧ್ಯಮದಲ್ಲಿ PAN ಅಥವಾ ಆಧಾರ್ ಕಾರ್ಡ್ ಫೋಟೋ ಹಾಕುವುದು…', ['ಅಪಾಯಕಾರಿ: ಮೋಸದ ಸಾಲಗಳಿಗೆ ದುರುಪಯೋಗ ಆಗಬಹುದು', 'ಸುರಕ್ಷಿತ', 'ಕಡ್ಡಾಯ'], 'ಕಳ್ಳರು ಈ ಫೋಟೋ ಬಳಸಿ ನಿಮ್ಮ ಹೆಸರಿನಲ್ಲಿ ನಕಲಿ ಖಾತೆ ತೆರೆಯಬಹುದು ಅಥವಾ ಸಾಲ ಪಡೆಯಬಹುದು.'],
    ['ಉಯಿಲು (ಆಸ್ತಿ ಬಗ್ಗೆ ಬರೆದಿಟ್ಟ ಇಚ್ಛೆ) ಕುಟುಂಬಕ್ಕೆ ಏನು ಸಹಾಯ ಮಾಡುತ್ತದೆ?', ['ಜಗಳ ತಪ್ಪಿಸಿ ಆಸ್ತಿ ಸುಗಮವಾಗಿ ವರ್ಗಾಯಿಸಲು', 'ಕಡಿಮೆ GST ಕಟ್ಟಲು', 'ಸಾಲ ಪಡೆಯಲು'], 'ಸ್ಪಷ್ಟ ಉಯಿಲು ಯಾರಿಗೆ ಏನು ಎಂದು ಹೇಳುತ್ತದೆ. ಕುಟುಂಬವನ್ನು ವಿವಾದ ಮತ್ತು ದೀರ್ಘ ಕೋರ್ಟ್ ಕೇಸ್‌ಗಳಿಂದ ಉಳಿಸುತ್ತದೆ.']
  ] }
},
hi: {
  budget: { n: 'बजट की बुनियाद', tip: 'हर महीने की शुरुआत में आसान योजना बनाएँ: पहले ज़रूरतें, फिर बचत, फिर शौक।', q: [
    ['बजट क्या है?', ['हर महीने पैसा कैसे इस्तेमाल करें, इसकी योजना', 'बैंक से लिया गया लोन', 'सिर्फ़ पुराने बिलों की सूची'], 'बजट खर्च से पहले बनाई गई योजना है। यह बताता है कि किस ज़रूरत, बचत और शौक के लिए कितना पैसा है।'],
    ['आमदनी ₹30,000 है। खर्च ₹27,000 है। कितनी बचत हुई?', ['₹3,000', '₹57,000', '₹27,000'], '₹30,000 − ₹27,000 = ₹3,000। बचत = आमदनी में से खर्च घटाने पर जो बचे।'],
    ['इनमें से कौन-सी चीज़ शौक नहीं, ज़रूरत है?', ['घर का किराया', 'पुराना फ़ोन ठीक होते हुए भी नया फ़ोन', 'हर हफ़्ते बाहर खाना'], 'ज़रूरतें वो हैं जिनके बिना परिवार नहीं चल सकता: किराया, खाना, स्कूल फ़ीस, दवाइयाँ। शौक रुक सकते हैं।'],
    ['बचत अलग रखने का सबसे अच्छा समय कब है?', ['तनख्वाह वाले दिन, खर्च से पहले', 'महीने के आख़िर में, जो बचे', 'सिर्फ़ बोनस मिलने पर'], 'महीने के आख़िर में अक्सर कुछ नहीं बचता। पहले बचत अलग रखें, फिर बाकी खर्च करें।'],
    ['50-30-20 का तरीका: 50% ज़रूरतों के लिए, 30% शौक के लिए। 20% किसके लिए है?', ['बचत और कर्ज़ चुकाने के लिए', 'सिर्फ़ त्योहारों के लिए', 'सिर्फ़ सोना खरीदने के लिए'], 'आख़िरी 20% आपका भविष्य बनाता है: बचत, इमरजेंसी का पैसा और कर्ज़ जल्दी चुकाना।']
  ] },
  save: { n: 'बचत और इमरजेंसी फ़ंड', tip: '3–6 महीने के घर खर्च जितना इमरजेंसी फ़ंड बनाएँ और ऐसी जगह रखें जहाँ से जल्दी निकाल सकें।', q: [
    ['इमरजेंसी फ़ंड क्या है?', ['अस्पताल के बिल या नौकरी छूटने जैसी अचानक ज़रूरत के लिए अलग रखा पैसा', 'सेल में खरीदारी का पैसा', 'रिश्तेदारों को दिया उधार'], 'अचानक मुसीबत आने पर इमरजेंसी फ़ंड आपको महँगा कर्ज़ लेने से बचाता है।'],
    ['इमरजेंसी का पैसा कहाँ रखना चाहिए?', ['सुरक्षित जगह जहाँ से जल्दी निकाल सकें, जैसे बचत खाता या छोटी FD', 'ऊपर-नीचे होने वाले शेयरों में', 'दोस्त को उधार देकर'], 'इमरजेंसी का पैसा सुरक्षित और जल्दी मिलने वाला होना चाहिए। ज़रूरत के समय शेयर गिरे हुए हो सकते हैं।'],
    ['घर का खर्च ₹20,000 महीना है। 6 महीने का इमरजेंसी फ़ंड कितना होगा?', ['₹1,20,000', '₹20,000', '₹60,000'], '₹20,000 × 6 महीने = ₹1,20,000।'],
    ['एक साल तक रोज़ ₹100 बचाएँ तो लगभग कितना होगा?', ['₹36,500', '₹3,650', '₹10,000'], '₹100 × 365 दिन = ₹36,500। रोज़ की छोटी बचत बड़ी बन जाती है।'],
    ['बचत में सबसे ज़्यादा कौन-सी आदत मदद करती है?', ['तनख्वाह वाले दिन बचत खाते में अपने-आप पैसा जाना', 'सारा पैसा पर्स में रखना', 'सिर्फ़ सिक्के बचाना'], 'जब बचत अपने-आप हो जाती है, तो याद रखने या खर्च का मन रोकने की ज़रूरत नहीं पड़ती।']
  ] },
  safe: { n: 'सुरक्षित बैंकिंग और UPI', tip: 'OTP या UPI PIN किसी को न बताएँ। पैसा पाने के लिए PIN कभी नहीं लगता। ऑनलाइन धोखे पर 1930 पर कॉल करें।', q: [
    ['UPI पर पैसा पाने के लिए क्या UPI PIN डालना पड़ता है?', ['नहीं, PIN सिर्फ़ पैसा भेजने के लिए है', 'हाँ, हमेशा', 'सिर्फ़ बड़ी रकम के लिए'], 'अगर कोई पैसा "पाने" के लिए PIN डालने को कहे, तो वह धोखा है। PIN से सिर्फ़ पैसा बाहर जाता है।'],
    ['कोई "बैंक से" फ़ोन करके आपका OTP माँगता है। आप क्या करेंगे?', ['कभी न बताएँ; फ़ोन काटकर कार्ड या पासबुक पर लिखे नंबर पर कॉल करें', 'जल्दी से बता दें', 'आधा बता दें'], 'बैंक कभी OTP, PIN या पासवर्ड नहीं माँगता। माँगने वाला चोरी करना चाहता है।'],
    ['मैसेज आया कि आपने इनाम जीता है, उसे पाने के लिए ₹500 "फ़ीस" भरें। यह…', ['लगभग पक्का धोखा है', 'किस्मत का दिन है', 'बैंक का सामान्य नियम है'], 'असली इनाम के लिए पहले पैसे नहीं भरने पड़ते। ऐसे मैसेज मिटा दें और उनके लिंक न दबाएँ।'],
    ['ऑनलाइन पैसा चोरी हो गया। राष्ट्रीय साइबर अपराध हेल्पलाइन नंबर कौन-सा है?', ['1930', '100', '1098'], 'तुरंत 1930 पर कॉल करें, या cybercrime.gov.in पर शिकायत करें। जल्दी कॉल करने से पैसा रुकने की उम्मीद सबसे ज़्यादा है।'],
    ['फ़ोन करने वाला रिफ़ंड में "मदद" के लिए स्क्रीन शेयर करने वाला ऐप डालने को कहता है। आपको…', ['मना करना चाहिए: वे आपका PIN और OTP देख सकते हैं', 'ऐप डाल देना चाहिए', 'डालकर बाद में हटा देना चाहिए'], 'स्क्रीन शेयर ऐप से अजनबी आपके फ़ोन की हर चीज़, OTP भी, देख सकते हैं। फ़ोन करने वाले के कहने पर कभी न डालें।']
  ] },
  interest: { n: 'ब्याज', tip: 'बचत पर ब्याज आपको फ़ायदा देता है, कर्ज़ पर ब्याज आपका खर्च बढ़ाता है। चक्रवृद्धि ब्याज (ब्याज पर ब्याज) में पैसा जितने लंबे समय तक रहे, उतना तेज़ बढ़ता है।', q: [
    ['₹1,000 को 10% साधारण ब्याज पर 1 साल रखें। कितना वापस मिलेगा?', ['₹1,100', '₹1,010', '₹2,000'], '₹1,000 का 10% = ₹100 ब्याज। ₹1,000 + ₹100 = ₹1,100।'],
    ['ब्याज क्या है?', ['पैसा इस्तेमाल करने के बदले मिलने वाला अतिरिक्त पैसा: बचत पर मिलता है, कर्ज़ पर देना पड़ता है', 'खाता खोलने की फ़ीस', 'एक तरह का टैक्स'], 'बैंक जमा पर आपको ब्याज देता है और लोन पर आपसे ब्याज लेता है।'],
    ['₹10,000 पर 10% सालाना चक्रवृद्धि ब्याज। 2 साल बाद कितना होगा?', ['₹12,100', '₹12,000', '₹11,000'], 'साल 1: ₹11,000। साल 2: ₹11,000 का 10% = ₹1,100 और, यानी ₹12,100।'],
    ['"चक्रवृद्धि ब्याज" का मतलब क्या है?', ['ब्याज पर भी ब्याज मिलना', 'सिर्फ़ पहली रकम पर ब्याज', 'कोई ब्याज नहीं'], 'हर साल का ब्याज रकम में जुड़ जाता है, और अगले साल बड़ी रकम पर ब्याज मिलता है।'],
    ['72 का नियम: 8% सालाना पर पैसा लगभग कितने साल में दोगुना होगा?', ['9 साल', '4 साल', '20 साल'], '72 ÷ 8 = 9। पैसा दोगुना होने में कितने साल लगेंगे, यह जानने के लिए 72 को सालाना दर से भाग दें।']
  ] },
  loan: { n: 'लोन और EMI', tip: 'सारी EMI मिलाकर आमदनी के लगभग एक-तिहाई से कम रखें। सिर्फ़ बैंक या RBI में रजिस्टर्ड लोन देने वालों से ही लोन लें।', q: [
    ['EMI क्या है?', ['लोन चुकाने के लिए हर महीने भरी जाने वाली एक जैसी रकम', 'बैंक से मिलने वाला बोनस', 'एक तरह का बीमा'], 'EMI = समान मासिक किस्त। हर EMI में थोड़ा लोन और थोड़ा ब्याज चुकता है।'],
    ['ज़्यादा सालों के लोन का आमतौर पर मतलब है…', ['छोटी EMI, पर कुल ब्याज ज़्यादा', 'छोटी EMI और ब्याज भी कम', 'बड़ी EMI'], 'लोन को ज़्यादा सालों में बाँटने से EMI कम होती है, पर ज़्यादा सालों तक ब्याज भरना पड़ता है।'],
    ['सारी EMI मिलाकर आमतौर पर इससे कम रहनी चाहिए…', ['महीने की आमदनी का एक-तिहाई (30–40%)', 'आमदनी का 80%', 'कोई सीमा नहीं'], 'अगर EMI आमदनी का बड़ा हिस्सा ले लें, तो घर खर्च और बचत के लिए कम बचता है।'],
    ['होम लोन में थोड़ा अतिरिक्त पैसा (प्रीपेमेंट) भरने से आमतौर पर…', ['कुल ब्याज घटता है और लोन जल्दी खत्म होता है', 'ब्याज बढ़ता है', 'कोई फ़र्क नहीं पड़ता'], 'अतिरिक्त पैसा बकाया लोन घटाता है, इसलिए ब्याज कम लगता है। प्रीपेमेंट के नियम अपने बैंक से पूछें।'],
    ['एक लोन ऐप बिना किसी जाँच के 5 मिनट में पैसा देता है, पर आपके कॉन्टैक्ट और फ़ोटो माँगता है। यह…', ['ख़तरे का संकेत है: सिर्फ़ बैंक या RBI में रजिस्टर्ड लोन देने वालों से लें', 'बहुत सुरक्षित है', 'हर लोन में सामान्य है'], 'कई गैर-कानूनी लोन ऐप कॉन्टैक्ट और फ़ोटो का गलत इस्तेमाल करके लोगों को धमकाते हैं। देखें कि लोन देने वाला RBI में रजिस्टर्ड है।']
  ] },
  card: { n: 'क्रेडिट कार्ड और स्कोर', tip: 'कार्ड का पूरा बिल आख़िरी तारीख तक भरें, और हर EMI समय पर भरें — इससे क्रेडिट स्कोर अच्छा रहता है।', q: [
    ['क्रेडिट कार्ड पर सिर्फ़ "मिनिमम ड्यू" भरें तो…', ['बाकी रकम पर ब्याज लगता है, अक्सर 36–45% सालाना', 'कोई ब्याज नहीं लगता', 'बैंक बाकी माफ़ कर देता है'], 'कार्ड का ब्याज सबसे महँगे कर्ज़ों में से है। सिर्फ़ मिनिमम भरने से बिल तेज़ी से बढ़ता है।'],
    ['क्रेडिट कार्ड की बिना ब्याज वाली अवधि तभी मिलती है जब आप…', ['पूरा बिल आख़िरी तारीख तक भरें', 'मिनिमम ड्यू भरें', 'कुछ दिन देर से भरें'], 'पूरा बिल न भरने पर ब्याज लगता है और बिना ब्याज वाली अवधि खत्म हो जाती है।'],
    ['क्रेडिट स्कोर (जैसे CIBIL) 300 से 900 तक होता है। 750 या उससे ज़्यादा स्कोर आमतौर पर…', ['अच्छा है', 'बुरा है', 'आप पर बकाया रकम है'], 'ऊँचा स्कोर दिखाता है कि आप समय पर चुकाते हैं। इससे लोन आसानी से और कम ब्याज पर मिलता है।'],
    ['क्रेडिट स्कोर में सबसे ज़्यादा मदद किससे मिलती है?', ['हर EMI और कार्ड बिल समय पर भरने से', 'एक साथ कई लोन के लिए अर्ज़ी देने से', 'सारे बैंक खाते बंद करने से'], 'समय पर भुगतान सबसे ज़रूरी है। एक साथ कई लोन की अर्ज़ियाँ स्कोर घटा सकती हैं।'],
    ['क्रेडिट कार्ड से ATM से नकद निकालने पर…', ['फ़ीस लगती है, और पहले दिन से ब्याज भी लगता है', 'कुछ नहीं लगता', 'डेबिट कार्ड जैसा ही है'], 'क्रेडिट कार्ड से नकद पर बिना ब्याज वाली अवधि नहीं मिलती। सिर्फ़ असली मुसीबत में इस्तेमाल करें।']
  ] },
  price: { n: 'महँगाई', tip: 'दाम हर साल बढ़ते हैं। बचत दाम से तेज़ बढ़नी चाहिए, इसलिए घर में बड़ी रकम नकद न रखें।', q: [
    ['महँगाई क्या है?', ['समय के साथ चीज़ों के दाम बढ़ना', 'दाम घटना', 'तनख्वाह बढ़ना'], 'महँगाई का मतलब है कि आज के ₹100 से अगले साल कम सामान आएगा।'],
    ['दाम हर साल 6% बढ़ते हैं और बचत पर 4% मिलता है। आपके पैसे से खरीदने की ताकत…', ['घटती है', 'बढ़ती है', 'उतनी ही रहती है'], 'पैसा 4% बढ़ता है पर दाम 6% बढ़ते हैं, इसलिए हर साल थोड़ा कम खरीद पाते हैं।'],
    ['कोई चीज़ आज ₹100 की है। 10% दाम बढ़ें तो अगले साल…', ['₹110', '₹100', '₹90'], '₹100 का 10% = ₹10, यानी ₹100 + ₹10 = ₹110।'],
    ['घर में कई साल तक बड़ी रकम नकद रखने से…', ['महँगाई से उसकी कीमत घटती है और चोरी भी हो सकती है', 'पैसा बढ़ता है', 'बचत का सबसे अच्छा तरीका है'], 'नकद पर कुछ नहीं मिलता, जबकि दाम बढ़ते रहते हैं। बैंक जमा पर कम से कम ब्याज मिलता है और वह सुरक्षित भी है।'],
    ['लगभग 6% सालाना महँगाई पर दाम लगभग कितने साल में दोगुने हो जाते हैं?', ['12 साल', '6 साल', '30 साल'], '72 का नियम: 72 ÷ 6 = 12 साल। पढ़ाई जैसे बड़े खर्चों की योजना यह ध्यान में रखकर बनाएँ।']
  ] },
  deposit: { n: 'FD, RD और जमा', tip: 'FD = एक बार एक रकम, RD = हर महीने एक जैसी रकम। दोनों सुरक्षित हैं और तय ब्याज देते हैं।', q: [
    ['RD (रेकरिंग डिपॉज़िट, यानी हर महीने की जमा) में आप…', ['हर महीने एक तय रकम जमा करते हैं', 'एक बार बड़ी रकम रखते हैं', 'हर महीने लोन लेते हैं'], 'RD बचत की आदत बनाता है: तय समय तक हर महीने एक जैसी रकम, तय ब्याज के साथ।'],
    ['FD (फ़िक्स्ड डिपॉज़िट) में आप…', ['एक बार एक रकम तय समय और तय दर पर रखते हैं', 'हर महीने छोटी रकम जमा करते हैं', 'जब चाहें बिना नियम निकालते हैं'], 'FD एक रकम को चुने हुए समय के लिए रखती है। ब्याज दर खोलते समय ही तय हो जाती है।'],
    ['FD को समय से पहले तोड़ने पर आमतौर पर…', ['थोड़ा कम ब्याज मिलता है (छोटा जुर्माना)', 'बोनस मिलता है', 'कभी तोड़ ही नहीं सकते'], 'ज़्यादातर FD पहले तोड़ी जा सकती हैं, पर बैंक थोड़ा कम ब्याज देता है। अपने बैंक का नियम देखें।'],
    ['क्या भारत में बैंक के बचत खाते या FD में रखे पैसे का बीमा होता है?', ['हाँ, हर बैंक में हर व्यक्ति के लिए एक सीमा तक (DICGC)', 'नहीं, कभी नहीं', 'हाँ, बिना किसी सीमा के'], 'DICGC हर बैंक में हर व्यक्ति की जमा का एक तय सीमा तक बीमा करता है। अभी की सीमा dicgc.org.in पर देखें।'],
    ['FD पर मिला ब्याज…', ['आपकी आमदनी में जुड़ता है और आपके स्लैब के हिसाब से टैक्स लगता है', 'हमेशा टैक्स-फ़्री है', 'सिर्फ़ वरिष्ठ नागरिकों पर टैक्स लगता है'], 'FD का ब्याज टैक्स वाली आमदनी है। बैंक TDS काट सकता है; कुल आमदनी टैक्स सीमा से कम हो तो फ़ॉर्म 15G/15H मदद करता है।']
  ] },
  fund: { n: 'SIP और म्यूचुअल फ़ंड', tip: 'म्यूचुअल फ़ंड ऊपर-नीचे होते हैं। जल्दी शुरू करें, लंबे समय रखें, और सिर्फ़ रजिस्टर्ड लोगों से खरीदें। यह सीख है, सलाह नहीं।', q: [
    ['SIP क्या है?', ['म्यूचुअल फ़ंड में नियमित रूप से (जैसे हर महीने) एक तय रकम डालना', 'एक तरह का लोन', 'एक तरह का बीमा'], 'SIP = सिस्टमैटिक इन्वेस्टमेंट प्लान। हर महीने एक छोटी तय रकम फ़ंड में जाती है।'],
    ['म्यूचुअल फ़ंड का रिटर्न…', ['पक्का नहीं होता; ऊपर-नीचे होता है', 'FD जैसा तय होता है', 'सरकार की गारंटी होती है'], 'फ़ंड की कीमत बाज़ार के साथ बदलती है। रिटर्न का वादा नहीं होता, ख़ासकर कम समय में।'],
    ['SIP जल्दी शुरू करना क्यों फ़ायदेमंद है?', ['पैसे को बढ़ने के लिए ज़्यादा साल (चक्रवृद्धि)', 'हमेशा टैक्स बचता है', 'मुनाफ़ा पक्का है'], 'समय सबसे बड़ा मददगार है। वही महीने की रकम 10 साल पहले शुरू करें तो बहुत ज़्यादा बढ़ सकती है।'],
    ['निवेश से पहले देखें कि बेचने वाला व्यक्ति…', ['रजिस्टर्ड है (AMFI डिस्ट्रीब्यूटर या SEBI रजिस्टर्ड सलाहकार)', 'मिलनसार और विनम्र है', 'WhatsApp पर मशहूर है'], 'रजिस्टर्ड लोगों को नियम मानने पड़ते हैं और उनकी शिकायत हो सकती है। नाम AMFI और SEBI की वेबसाइट पर देख सकते हैं।'],
    ['कोई वादा करता है "1 साल में पैसा डबल, कोई जोखिम नहीं"। यह…', ['ख़तरे का निशान है: ज़्यादा रिटर्न के साथ हमेशा जोखिम होता है', 'बढ़िया योजना है', 'सामान्य है'], 'कोई असली निवेश बिना जोखिम एक साल में पैसा दोगुना नहीं करता। ऐसे वादे ज़्यादातर धोखा होते हैं।']
  ] },
  insure: { n: 'बीमा', tip: 'घर के हर सदस्य का हेल्थ इंश्योरेंस और कमाने वाले का जीवन बीमा परिवार को सबसे ज़्यादा बचाते हैं। खरीदते समय हमेशा सच बताएँ।', q: [
    ['हेल्थ इंश्योरेंस किसका खर्च भरने में मदद करता है?', ['अस्पताल के बिल', 'खरीदारी', 'स्कूल फ़ीस'], 'अस्पताल में भर्ती होने का खर्च लाखों में हो सकता है। हेल्थ इंश्योरेंस उसका बड़ा हिस्सा भरता है।'],
    ['टर्म जीवन बीमा किसलिए होता है?', ['कमाने वाले सदस्य के न रहने पर परिवार को पैसा देने के लिए', 'FD जैसा रिटर्न देने के लिए', 'अस्पताल के बिल भरने के लिए'], 'टर्म बीमा सिर्फ़ सुरक्षा है: छोटे सालाना प्रीमियम पर बड़ी रकम का कवर, ताकि परिवार संभल सके।'],
    ['नॉमिनी कौन होता है?', ['पॉलिसी लेने वाले या खाताधारक के न रहने पर पैसा पाने वाला व्यक्ति', 'बीमा एजेंट', 'बैंक मैनेजर'], 'हमेशा नॉमिनी जोड़ें, ताकि परिवार को लंबी काग़ज़ी कार्यवाही के बिना पैसा मिले।'],
    ['बीमा खरीदते समय आपको…', ['सेहत और आदतों के बारे में सच बताना चाहिए', 'कम प्रीमियम के लिए बीमारी छिपानी चाहिए', 'बिना पढ़े सब एजेंट को भरने देना चाहिए'], 'बातें छिपाने पर, सबसे ज़रूरत के समय कंपनी क्लेम ठुकरा सकती है।'],
    ['हेल्थ इंश्योरेंस में "वेटिंग पीरियड" का मतलब है…', ['कुछ बीमारियाँ खरीदने के एक तय समय बाद ही कवर होती हैं', 'अस्पताल की लाइन में इंतज़ार', 'प्रीमियम लेने से पहले बैंक का इंतज़ार'], 'पहले से मौजूद बीमारियाँ और कुछ इलाज वेटिंग पीरियड के बाद ही कवर होते हैं। खरीदने से पहले पढ़ें।']
  ] },
  govt: { n: 'सरकारी बचत योजनाएँ', tip: 'PPF, सुकन्या समृद्धि और अटल पेंशन जैसी डाकघर और बैंक योजनाएँ सुरक्षित, लंबे समय की बचत के तरीके हैं।', q: [
    ['सुकन्या समृद्धि योजना किसके लिए है?', ['बेटी (बालिका) के लिए', 'सिर्फ़ वरिष्ठ नागरिकों के लिए', 'सिर्फ़ किसानों के लिए'], '10 साल से कम उम्र की बेटी के लिए माता-पिता खाता खोल सकते हैं, उसकी पढ़ाई और शादी के लिए बचत करने को।'],
    ['PPF खाता कितने साल चलता है?', ['15 साल (हर बार 5 साल के लिए आगे बढ़ा सकते हैं)', '1 साल', '50 साल'], 'PPF 15 साल की लंबी बचत है। छोटी सालाना जमा सुरक्षित रूप से बढ़ती है।'],
    ['अटल पेंशन योजना क्या देती है?', ['60 साल के बाद तय मासिक पेंशन', 'मुफ़्त घर', 'लोन'], 'काम करते समय हर महीने छोटी रकम भरें, और 60 के बाद तय पेंशन पाएँ।'],
    ['PPF या सुकन्या समृद्धि खाता कहाँ खोल सकते हैं?', ['डाकघर या अधिकृत बैंक में', 'सिर्फ़ मोबाइल ऐप में', 'किसी भी दुकान पर'], 'ये सरकारी योजनाएँ हैं, जो डाकघर और अधिकृत बैंकों में खुलती हैं।'],
    ['PPF जैसी छोटी बचत योजनाओं की ब्याज दर…', ['सरकार हर तीन महीने में तय करती है', 'हमेशा के लिए तय है', 'हर डाकघर अपनी तय करता है'], 'सरकार हर तीन महीने में ये दरें घोषित करती है, इसलिए ये बदल सकती हैं।']
  ] },
  docs: { n: 'काग़ज़ात और नॉमिनी', tip: 'हर जगह नॉमिनी जोड़ें, खातों और पॉलिसियों की एक सूची रखें, और किसी भरोसेमंद घरवाले को बताएँ कि वह कहाँ है।', q: [
    ['बैंक खाते और FD में नॉमिनी क्यों जोड़ें?', ['ताकि आपको कुछ हो जाए तो परिवार को पैसा आसानी से मिले', 'ज़्यादा ब्याज के लिए', 'लोन के लिए'], 'नॉमिनी न हो तो परिवार को पैसा पाने में बहुत काग़ज़ और महीनों लग सकते हैं।'],
    ['खातों और पॉलिसियों की जानकारी कहाँ रखनी चाहिए?', ['एक सूची में सुरक्षित, और किसी भरोसेमंद घरवाले को पता हो कि कहाँ है', 'कहीं नहीं, सिर्फ़ याद में', 'किसी अजनबी के पास'], 'मुसीबत में परिवार को पता होना चाहिए कि क्या-क्या है और कहाँ मिलेगा।'],
    ['KYC क्या है?', ['बैंक को अपनी पहचान और पता साबित करना (अपने ग्राहक को जानें)', 'एक तरह का लोन', 'एक टैक्स'], 'कानून के हिसाब से बैंक और फ़ंड को KYC चाहिए। KYC के काग़ज़ सिर्फ़ सीधे बैंक या दफ़्तर को दें।'],
    ['सोशल मीडिया पर PAN या आधार कार्ड की फ़ोटो डालना…', ['ख़तरनाक है: इनका धोखे से लोन लेने में गलत इस्तेमाल हो सकता है', 'सुरक्षित है', 'ज़रूरी है'], 'चोर इन फ़ोटो से आपके नाम पर नकली खाते खोल सकते हैं या लोन ले सकते हैं।'],
    ['वसीयत (संपत्ति के बारे में लिखी इच्छा) परिवार की किसमें मदद करती है?', ['झगड़े से बचने और संपत्ति आसानी से देने में', 'कम GST भरने में', 'लोन लेने में'], 'साफ़ वसीयत बताती है कि किसे क्या मिलेगा। इससे परिवार विवाद और लंबे कोर्ट केस से बचता है।']
  ] }
}
};
