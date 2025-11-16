const sessions = [
    { id: 'sess-abc-123', title: 'Data Structures Question' },
    { id: 'sess-def-456', title: 'Marketing Budget Analysis' },
];

const conversationHistory = {
    'sess-abc-123': [
        { sender: 'user', text: 'What are the main types of linked lists?' },
        { sender: 'bot', text: 'Linked lists are versatile structures. Here is a comparison of the main types:', data: [
            { Type: 'Singly', Purpose: 'Basic structure, fast insertions', Complexity: 'O(n) for searching' },
            { Type: 'Doubly', Purpose: 'Bidirectional traversal, easier deletions', Complexity: 'O(1) for known node deletion' },
            { Type: 'Circular', Purpose: 'Continuous looping data, queue implementation', Complexity: 'O(n) worst case' },
        ]},
    ],
    'sess-def-456': [
        { sender: 'user', text: 'What was our Q3 marketing spend vs. return?' },
        { sender: 'bot', text: 'The Q3 performance summary is below:', data: [
            { Channel: 'Social Ads', Spend: '$15k', Return: '$45k' },
            { Channel: 'Email', Spend: '$2k', Return: '$20k' },
            { Channel: 'Search Ads', Spend: '$30k', Return: '$80k' },
        ]},
    ],
};

// Function to generate a new unique ID
const generateNewSessionId = () => {
    return 'sess-' + Math.random().toString(36).substring(2, 9);
};

// The structured data format for a NEW tabular response
const newTabularResponse = [
    { Col1: 'New Data Point A', Col2: 100, Col3: 'Active' },
    { Col1: 'New Data Point B', Col2: 250, Col3: 'Pending' },
];

const newChatResponse = {
    description: "Thank you for your question. Here is a mock, structured response in tabular format for demonstration:",
    tableData: newTabularResponse,
};

module.exports = {
    sessions,
    conversationHistory,
    generateNewSessionId,
    newChatResponse,
};