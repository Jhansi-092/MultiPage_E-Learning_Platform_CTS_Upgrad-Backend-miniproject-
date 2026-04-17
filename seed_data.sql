-- =====================================================
-- EduLearn Platform - Comprehensive Seed Data
-- 8 Courses, Lessons, Quizzes, and Questions
-- =====================================================

-- First check if we need an instructor user (CreatedBy FK)
IF NOT EXISTS (SELECT 1 FROM Users WHERE Email = 'instructor@edulearn.edu')
BEGIN
    INSERT INTO Users (FullName, Email, PasswordHash, CreatedAt)
    VALUES ('Dr. Sarah Mitchell', 'instructor@edulearn.edu', 'hashed_pw_placeholder', GETDATE());
END
GO

DECLARE @InstructorId INT = (SELECT TOP 1 UserId FROM Users WHERE Email = 'instructor@edulearn.edu');

-- =====================================================
-- COURSE 1: Python Programming Fundamentals
-- =====================================================
INSERT INTO Courses (Title, Description, CreatedBy, CreatedAt)
VALUES ('Python Programming Fundamentals', 'Master the basics of Python programming including variables, data types, control flow, functions, and object-oriented concepts.', @InstructorId, GETDATE());

DECLARE @C1 INT = SCOPE_IDENTITY();

INSERT INTO Lessons (CourseId, Title, Content, OrderIndex) VALUES
(@C1, 'Introduction to Python', 'Python is a versatile, high-level programming language known for its readability and simplicity. Created by Guido van Rossum in 1991, Python has become one of the most popular languages in the world. It supports multiple programming paradigms including procedural, object-oriented, and functional programming.', 1),
(@C1, 'Variables and Data Types', 'In Python, variables are containers for storing data values. Python has several built-in data types: int (integers), float (decimal numbers), str (strings), bool (boolean), list (ordered collection), tuple (immutable collection), dict (key-value pairs), and set (unordered unique collection).', 2),
(@C1, 'Control Flow and Loops', 'Control flow statements allow you to control the execution path of your program. Python provides if/elif/else for conditional execution, for loops for iterating over sequences, while loops for repeated execution, and break/continue for loop control.', 3);

INSERT INTO Quizzes (CourseId, Title) VALUES (@C1, 'Python Basics Quiz');
DECLARE @Q1 INT = SCOPE_IDENTITY();

INSERT INTO Questions (QuizId, QuestionText, OptionA, OptionB, OptionC, OptionD, CorrectAnswer) VALUES
(@Q1, 'What is the correct file extension for Python files?', '.pyth', '.pt', '.py', '.pyt', 'C'),
(@Q1, 'Which function is used to output text in Python?', 'echo()', 'print()', 'output()', 'write()', 'B'),
(@Q1, 'How do you create a variable in Python?', 'var x = 5', 'int x = 5', 'x = 5', 'dim x = 5', 'C'),
(@Q1, 'Which data type is used to store True or False?', 'str', 'int', 'float', 'bool', 'D'),
(@Q1, 'What keyword starts a function definition in Python?', 'function', 'def', 'fun', 'func', 'B');

-- =====================================================
-- COURSE 2: Web Development with HTML & CSS
-- =====================================================
INSERT INTO Courses (Title, Description, CreatedBy, CreatedAt)
VALUES ('Web Development with HTML & CSS', 'Learn to build beautiful, responsive websites from scratch using modern HTML5 and CSS3 techniques including Flexbox and Grid layouts.', @InstructorId, GETDATE());

DECLARE @C2 INT = SCOPE_IDENTITY();

INSERT INTO Lessons (CourseId, Title, Content, OrderIndex) VALUES
(@C2, 'HTML Document Structure', 'HTML (HyperText Markup Language) is the standard markup language for creating web pages. Every HTML document starts with a DOCTYPE declaration, followed by the html, head, and body elements. The head contains metadata, while the body contains the visible content.', 1),
(@C2, 'CSS Selectors and Properties', 'CSS (Cascading Style Sheets) controls the visual presentation of HTML elements. Selectors target elements to style, while properties define the visual changes. Common selectors include element, class (.classname), ID (#idname), and attribute selectors.', 2),
(@C2, 'Responsive Design with Flexbox', 'Flexbox is a one-dimensional layout model that provides efficient space distribution between items in a container. Key properties include display: flex, flex-direction, justify-content, align-items, and flex-wrap for creating responsive layouts.', 3);

INSERT INTO Quizzes (CourseId, Title) VALUES (@C2, 'HTML & CSS Assessment');
DECLARE @Q2 INT = SCOPE_IDENTITY();

INSERT INTO Questions (QuizId, QuestionText, OptionA, OptionB, OptionC, OptionD, CorrectAnswer) VALUES
(@Q2, 'What does HTML stand for?', 'Hyper Text Markup Language', 'High Tech Modern Language', 'Hyper Transfer Markup Language', 'Home Tool Markup Language', 'A'),
(@Q2, 'Which CSS property is used to change text color?', 'font-color', 'text-color', 'color', 'foreground', 'C'),
(@Q2, 'What is the correct HTML element for the largest heading?', '<heading>', '<head>', '<h6>', '<h1>', 'D'),
(@Q2, 'Which CSS display value creates a flex container?', 'display: block', 'display: flex', 'display: grid', 'display: inline', 'B'),
(@Q2, 'What does the "box-sizing: border-box" property do?', 'Adds a border to all boxes', 'Includes padding and border in element width', 'Creates a shadow box effect', 'Removes all borders', 'B');

-- =====================================================
-- COURSE 3: JavaScript Essentials
-- =====================================================
INSERT INTO Courses (Title, Description, CreatedBy, CreatedAt)
VALUES ('JavaScript Essentials', 'Dive into JavaScript programming covering ES6+ features, DOM manipulation, asynchronous programming, and modern development patterns.', @InstructorId, GETDATE());

DECLARE @C3 INT = SCOPE_IDENTITY();

INSERT INTO Lessons (CourseId, Title, Content, OrderIndex) VALUES
(@C3, 'JavaScript Fundamentals', 'JavaScript is a versatile programming language primarily used for web development. It supports dynamic typing, first-class functions, and prototype-based object orientation. Modern JavaScript (ES6+) introduces let/const, arrow functions, template literals, and destructuring.', 1),
(@C3, 'DOM Manipulation', 'The Document Object Model (DOM) represents the HTML document as a tree of nodes. JavaScript can access and modify these nodes using methods like getElementById, querySelector, createElement, and addEventListener to create interactive web pages.', 2),
(@C3, 'Asynchronous JavaScript', 'Asynchronous programming in JavaScript handles operations that take time without blocking the main thread. Key concepts include callbacks, Promises (then/catch), async/await syntax, and the Fetch API for making HTTP requests.', 3);

INSERT INTO Quizzes (CourseId, Title) VALUES (@C3, 'JavaScript Mastery Quiz');
DECLARE @Q3 INT = SCOPE_IDENTITY();

INSERT INTO Questions (QuizId, QuestionText, OptionA, OptionB, OptionC, OptionD, CorrectAnswer) VALUES
(@Q3, 'Which keyword declares a block-scoped variable in JavaScript?', 'var', 'let', 'dim', 'define', 'B'),
(@Q3, 'What does "===" operator check in JavaScript?', 'Value only', 'Type only', 'Value and type', 'Reference', 'C'),
(@Q3, 'Which method adds an element to the end of an array?', 'append()', 'push()', 'add()', 'insert()', 'B'),
(@Q3, 'What does the "async" keyword do?', 'Makes a function synchronous', 'Makes a function return a Promise', 'Pauses execution', 'Creates a new thread', 'B'),
(@Q3, 'Which method selects an element by its CSS selector?', 'getElementById()', 'querySelector()', 'getElement()', 'findElement()', 'B');

-- =====================================================
-- COURSE 4: Data Science with R
-- =====================================================
INSERT INTO Courses (Title, Description, CreatedBy, CreatedAt)
VALUES ('Data Science with R', 'Explore data analysis, visualization, and statistical modeling using the R programming language with real-world datasets and hands-on projects.', @InstructorId, GETDATE());

DECLARE @C4 INT = SCOPE_IDENTITY();

INSERT INTO Lessons (CourseId, Title, Content, OrderIndex) VALUES
(@C4, 'Introduction to R Programming', 'R is a powerful statistical programming language widely used in data science, bioinformatics, and academic research. It provides extensive libraries for data manipulation (dplyr, tidyr), visualization (ggplot2), and machine learning (caret, randomForest).', 1),
(@C4, 'Data Wrangling with dplyr', 'The dplyr package provides a grammar of data manipulation with five key verbs: filter() to subset rows, select() to choose columns, mutate() to create new columns, summarise() to aggregate data, and arrange() to sort results. These can be chained using the pipe operator (%>%).', 2),
(@C4, 'Data Visualization with ggplot2', 'ggplot2 implements the Grammar of Graphics, building plots layer by layer. Start with ggplot() and data, add geometries (geom_point, geom_bar, geom_line), map aesthetics (color, size, shape), and customize with themes and labels for publication-quality figures.', 3);

INSERT INTO Quizzes (CourseId, Title) VALUES (@C4, 'R Programming Quiz');
DECLARE @Q4 INT = SCOPE_IDENTITY();

INSERT INTO Questions (QuizId, QuestionText, OptionA, OptionB, OptionC, OptionD, CorrectAnswer) VALUES
(@Q4, 'What is R primarily used for?', 'Web development', 'Mobile apps', 'Statistical computing', 'Game development', 'C'),
(@Q4, 'Which R package is used for data visualization?', 'matplotlib', 'ggplot2', 'seaborn', 'plotly', 'B'),
(@Q4, 'What does the pipe operator %>% do in R?', 'Assigns a value', 'Chains function calls', 'Creates a loop', 'Defines a function', 'B'),
(@Q4, 'Which function reads a CSV file in R?', 'read.csv()', 'import.csv()', 'load.csv()', 'open.csv()', 'A'),
(@Q4, 'What does the filter() function from dplyr do?', 'Removes columns', 'Subsets rows based on conditions', 'Sorts the data', 'Groups the data', 'B');

-- =====================================================
-- COURSE 5: Database Management with SQL
-- =====================================================
INSERT INTO Courses (Title, Description, CreatedBy, CreatedAt)
VALUES ('Database Management with SQL', 'Master relational database concepts, SQL queries, joins, subqueries, stored procedures, and database optimization techniques.', @InstructorId, GETDATE());

DECLARE @C5 INT = SCOPE_IDENTITY();

INSERT INTO Lessons (CourseId, Title, Content, OrderIndex) VALUES
(@C5, 'Relational Database Concepts', 'A relational database organizes data into tables (relations) with rows (tuples) and columns (attributes). Key concepts include primary keys (unique identifiers), foreign keys (references between tables), normalization (reducing redundancy), and ACID properties for transactions.', 1),
(@C5, 'SQL Queries and Joins', 'SQL (Structured Query Language) is the standard language for managing relational databases. Essential operations include SELECT for retrieving data, INSERT for adding records, UPDATE for modifying data, DELETE for removing records, and various JOIN types (INNER, LEFT, RIGHT, FULL) for combining tables.', 2),
(@C5, 'Advanced SQL Features', 'Advanced SQL includes subqueries (nested queries), window functions (ROW_NUMBER, RANK, LAG, LEAD), Common Table Expressions (CTEs), stored procedures for reusable logic, triggers for automatic actions, and indexing strategies for performance optimization.', 3);

INSERT INTO Quizzes (CourseId, Title) VALUES (@C5, 'SQL Fundamentals Quiz');
DECLARE @Q5 INT = SCOPE_IDENTITY();

INSERT INTO Questions (QuizId, QuestionText, OptionA, OptionB, OptionC, OptionD, CorrectAnswer) VALUES
(@Q5, 'What does SQL stand for?', 'Structured Query Language', 'Simple Query Language', 'Standard Query Logic', 'Sequential Query Language', 'A'),
(@Q5, 'Which SQL clause is used to filter rows?', 'FILTER', 'WHERE', 'HAVING', 'SELECT', 'B'),
(@Q5, 'What type of JOIN returns all rows from both tables?', 'INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL OUTER JOIN', 'D'),
(@Q5, 'Which keyword removes duplicate rows from results?', 'UNIQUE', 'DISTINCT', 'DIFFERENT', 'SINGLE', 'B'),
(@Q5, 'What is a PRIMARY KEY?', 'A foreign reference', 'A unique identifier for each row', 'An index type', 'A column constraint', 'B');

-- =====================================================
-- COURSE 6: Machine Learning Fundamentals
-- =====================================================
INSERT INTO Courses (Title, Description, CreatedBy, CreatedAt)
VALUES ('Machine Learning Fundamentals', 'Understand supervised and unsupervised learning algorithms, model evaluation, feature engineering, and build your first ML models with scikit-learn.', @InstructorId, GETDATE());

DECLARE @C6 INT = SCOPE_IDENTITY();

INSERT INTO Lessons (CourseId, Title, Content, OrderIndex) VALUES
(@C6, 'What is Machine Learning?', 'Machine Learning is a subset of artificial intelligence where computers learn patterns from data without being explicitly programmed. The three main types are: Supervised Learning (labeled data), Unsupervised Learning (unlabeled data), and Reinforcement Learning (reward-based).', 1),
(@C6, 'Supervised Learning Algorithms', 'Supervised learning uses labeled training data to learn a mapping function. Common algorithms include Linear Regression (predicting continuous values), Logistic Regression (classification), Decision Trees, Random Forests, Support Vector Machines (SVM), and K-Nearest Neighbors (KNN).', 2),
(@C6, 'Model Evaluation and Tuning', 'Evaluating ML models requires proper metrics: accuracy, precision, recall, F1-score for classification; MSE, RMSE, R-squared for regression. Techniques include train/test split, cross-validation, hyperparameter tuning with GridSearchCV, and avoiding overfitting/underfitting.', 3);

INSERT INTO Quizzes (CourseId, Title) VALUES (@C6, 'Machine Learning Quiz');
DECLARE @Q6 INT = SCOPE_IDENTITY();

INSERT INTO Questions (QuizId, QuestionText, OptionA, OptionB, OptionC, OptionD, CorrectAnswer) VALUES
(@Q6, 'Which type of ML uses labeled data?', 'Unsupervised', 'Supervised', 'Reinforcement', 'Semi-supervised', 'B'),
(@Q6, 'What algorithm is best for predicting continuous values?', 'Logistic Regression', 'Decision Tree Classifier', 'Linear Regression', 'K-Means', 'C'),
(@Q6, 'What is overfitting?', 'Model performs poorly on all data', 'Model memorizes training data', 'Model is too simple', 'Model has too few features', 'B'),
(@Q6, 'Which metric measures the ratio of true positives?', 'Accuracy', 'Precision', 'Recall', 'F1-Score', 'C'),
(@Q6, 'What does cross-validation help prevent?', 'Data leakage', 'Overfitting', 'Missing values', 'Feature scaling', 'B');

-- =====================================================
-- COURSE 7: Cloud Computing with AWS
-- =====================================================
INSERT INTO Courses (Title, Description, CreatedBy, CreatedAt)
VALUES ('Cloud Computing with AWS', 'Learn Amazon Web Services (AWS) core services including EC2, S3, RDS, Lambda, and best practices for designing scalable cloud architectures.', @InstructorId, GETDATE());

DECLARE @C7 INT = SCOPE_IDENTITY();

INSERT INTO Lessons (CourseId, Title, Content, OrderIndex) VALUES
(@C7, 'Introduction to Cloud Computing', 'Cloud computing provides on-demand computing resources over the internet. The three service models are IaaS (Infrastructure as a Service), PaaS (Platform as a Service), and SaaS (Software as a Service). Benefits include scalability, cost efficiency, and global reach.', 1),
(@C7, 'Core AWS Services', 'AWS provides 200+ services. Key services include: EC2 (virtual servers), S3 (object storage), RDS (managed databases), Lambda (serverless functions), VPC (virtual networking), IAM (identity management), and CloudFront (CDN). Understanding these forms the foundation of cloud architecture.', 2),
(@C7, 'Serverless Architecture with Lambda', 'AWS Lambda lets you run code without managing servers. You upload your code, set triggers (API Gateway, S3 events, DynamoDB streams), and Lambda handles scaling automatically. Combined with API Gateway and DynamoDB, you can build fully serverless applications.', 3);

INSERT INTO Quizzes (CourseId, Title) VALUES (@C7, 'AWS Cloud Quiz');
DECLARE @Q7 INT = SCOPE_IDENTITY();

INSERT INTO Questions (QuizId, QuestionText, OptionA, OptionB, OptionC, OptionD, CorrectAnswer) VALUES
(@Q7, 'What does EC2 stand for?', 'Elastic Cloud Computing', 'Elastic Compute Cloud', 'Enterprise Cloud Container', 'Efficient Computing Cluster', 'B'),
(@Q7, 'Which AWS service provides object storage?', 'EBS', 'RDS', 'S3', 'DynamoDB', 'C'),
(@Q7, 'What is AWS Lambda?', 'A virtual machine service', 'A serverless compute service', 'A database service', 'A networking service', 'B'),
(@Q7, 'Which service model provides the most control?', 'SaaS', 'PaaS', 'IaaS', 'FaaS', 'C'),
(@Q7, 'What does IAM stand for in AWS?', 'Internet Access Manager', 'Identity and Access Management', 'Integrated Application Module', 'Instance Availability Monitor', 'B');

-- =====================================================
-- COURSE 8: Cybersecurity Essentials
-- =====================================================
INSERT INTO Courses (Title, Description, CreatedBy, CreatedAt)
VALUES ('Cybersecurity Essentials', 'Understand network security, encryption, ethical hacking, threat analysis, and best practices for protecting systems and data in the digital age.', @InstructorId, GETDATE());

DECLARE @C8 INT = SCOPE_IDENTITY();

INSERT INTO Lessons (CourseId, Title, Content, OrderIndex) VALUES
(@C8, 'Cybersecurity Fundamentals', 'Cybersecurity protects systems, networks, and data from digital attacks. The CIA Triad (Confidentiality, Integrity, Availability) forms the foundation. Common threats include malware, phishing, ransomware, DDoS attacks, and social engineering.', 1),
(@C8, 'Encryption and Cryptography', 'Encryption transforms readable data into an unreadable format. Symmetric encryption (AES) uses one key, while asymmetric encryption (RSA) uses a public-private key pair. Hashing (SHA-256) creates fixed-length digests. TLS/SSL secures web communication (HTTPS).', 2),
(@C8, 'Network Security and Firewalls', 'Network security implements multiple layers of defense. Firewalls filter traffic based on rules. IDS/IPS detect and prevent intrusions. VPNs encrypt network traffic. Network segmentation isolates critical systems. Regular vulnerability scanning identifies weaknesses.', 3);

INSERT INTO Quizzes (CourseId, Title) VALUES (@C8, 'Cybersecurity Assessment');
DECLARE @Q8 INT = SCOPE_IDENTITY();

INSERT INTO Questions (QuizId, QuestionText, OptionA, OptionB, OptionC, OptionD, CorrectAnswer) VALUES
(@Q8, 'What does CIA stand for in cybersecurity?', 'Central Intelligence Agency', 'Confidentiality, Integrity, Availability', 'Cryptographic Information Access', 'Computer Infrastructure Analysis', 'B'),
(@Q8, 'Which encryption type uses a public-private key pair?', 'Symmetric', 'Asymmetric', 'Hashing', 'Steganography', 'B'),
(@Q8, 'What is phishing?', 'A network scanning tool', 'A social engineering attack via fraudulent emails', 'A type of firewall', 'A password cracking method', 'B'),
(@Q8, 'What protocol secures web traffic?', 'HTTP', 'FTP', 'HTTPS/TLS', 'SMTP', 'C'),
(@Q8, 'What does a firewall do?', 'Encrypts all data', 'Filters network traffic based on rules', 'Backs up data', 'Scans for viruses', 'B');

PRINT '✅ Seed complete: 8 courses, 24 lessons, 8 quizzes, 40 questions inserted.';
GO
