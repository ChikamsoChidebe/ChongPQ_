import React, { useState } from 'react';
import { Container, Card, CardContent, TextField, Button, Typography, Box, Chip } from '@mui/material';
import axios from 'axios';

const StudyAssistant = () => {
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!question.trim()) return;
    
    setLoading(true);
    try {
      const result = await axios.post('/api/ai/study-help', {
        question,
        topic: 'General'
      });
      setResponse(result.data);
    } catch (error) {
      console.error('Error getting AI help:', error);
    }
    setLoading(false);
  };

  const quickQuestions = [
    'Explain this topic',
    'Give me practice problems',
    'Summarize key points',
    'What should I study next?'
  ];

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>AI Study Assistant</Typography>
      
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Ask me anything about your studies..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            sx={{ mb: 2 }}
          />
          <Button 
            variant="contained" 
            onClick={handleAsk}
            disabled={loading || !question.trim()}
          >
            {loading ? 'Thinking...' : 'Ask AI'}
          </Button>
        </CardContent>
      </Card>

      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" gutterBottom>Quick Questions:</Typography>
        {quickQuestions.map((q, index) => (
          <Chip
            key={index}
            label={q}
            onClick={() => setQuestion(q)}
            sx={{ mr: 1, mb: 1 }}
            variant="outlined"
          />
        ))}
      </Box>

      {response && (
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>AI Response:</Typography>
            <Typography paragraph>{response.response}</Typography>
            
            {response.suggestions && (
              <>
                <Typography variant="h6" gutterBottom>Suggestions:</Typography>
                {response.suggestions.map((suggestion, index) => (
                  <Chip key={index} label={suggestion} sx={{ mr: 1, mb: 1 }} />
                ))}
              </>
            )}
          </CardContent>
        </Card>
      )}
    </Container>
  );
};

export default StudyAssistant;